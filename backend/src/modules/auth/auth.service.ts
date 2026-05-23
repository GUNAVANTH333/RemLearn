import prisma from "../../config/db";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/token";




const SALT_ROUNDS = 12
interface registerDTO {
    email: string,
    displayName: string,
    password: string
}

interface loginDTO {
    email: string,
    password: string
}

export const register = async (body: registerDTO) => {
    const { email, displayName, password } = body
    const existing = await prisma.user.findUnique({ where: { email: email } })
    if (existing) {
        throw new Error("User already exists")
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const user = await prisma.user.create(
        {
            data:
            {
                email, displayName, password: passwordHash
            }
        })
    const token = generateToken(user)


    return

}

export const login = async (body: loginDTO) => {
    const { email, password } = body
    const user = await prisma.user.findUnique({where: {email}})
    if (!user) {
        throw new Error("Invalid Email or Password")
    }
    const checkPass = bcrypt.compare(password,user.password)
    if (!checkPass) {
        throw new Error("Invalid Email or Password")
    }

    const token = generateToken(user)
    return
}
