-- CreateEnum
CREATE TYPE "SourceType" AS ENUM ('article', 'video', 'podcast', 'book', 'course', 'other');

-- CreateEnum
CREATE TYPE "TestStatus" AS ENUM ('in_progress', 'completed');

-- CreateEnum
CREATE TYPE "QuestionOutcome" AS ENUM ('correct', 'incorrect', 'not_learned', 'unanswered');

-- CreateEnum
CREATE TYPE "SuggestionType" AS ENUM ('adjacent_topic', 'new_insight');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('streak_reminder', 'topic_decay', 'weekly_test_ready', 'spaced_repetition_due');

-- CreateEnum
CREATE TYPE "RevisionSessionType" AS ENUM ('post_test', 'on_demand');

-- CreateEnum
CREATE TYPE "RevisionOutcome" AS ENUM ('correct', 'incorrect', 'skipped');

-- CreateEnum
CREATE TYPE "SRQStatus" AS ENUM ('pending', 'due', 'completed', 'suspended');

-- CreateEnum
CREATE TYPE "StabilityType" AS ENUM ('stable', 'fast_moving');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "currentStreakDays" INTEGER NOT NULL DEFAULT 0,
    "longestStreakDays" INTEGER NOT NULL DEFAULT 0,
    "lastLoggedDate" DATE,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bases" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "colorHex" TEXT NOT NULL DEFAULT '#7F77DD',
    "icon" TEXT NOT NULL DEFAULT 'brain',
    "stabilityType" "StabilityType" NOT NULL DEFAULT 'fast_moving',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "topics" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "baseId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "note" TEXT,
    "sourceUrl" TEXT,
    "sourceType" "SourceType",
    "learnedOn" DATE NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "topics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "weekly_tests" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "weekStart" DATE NOT NULL,
    "weekEnd" DATE NOT NULL,
    "status" "TestStatus" NOT NULL DEFAULT 'in_progress',
    "totalQuestions" INTEGER NOT NULL DEFAULT 0,
    "correctCount" INTEGER NOT NULL DEFAULT 0,
    "skippedCount" INTEGER NOT NULL DEFAULT 0,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "weekly_tests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "test_questions" (
    "id" TEXT NOT NULL,
    "weeklyTestId" TEXT,
    "topicId" TEXT NOT NULL,
    "baseId" TEXT NOT NULL,
    "userId" TEXT,
    "isPool" BOOLEAN NOT NULL DEFAULT true,
    "conceptTag" TEXT NOT NULL,
    "questionText" TEXT NOT NULL,
    "answerText" TEXT NOT NULL,
    "sourceUrl" TEXT,
    "sourceName" TEXT,
    "scopingContext" TEXT,
    "outcome" "QuestionOutcome" NOT NULL DEFAULT 'unanswered',
    "confidenceScore" INTEGER,
    "answeredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "test_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "depth_maps" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "baseId" TEXT NOT NULL,
    "depthScore" INTEGER NOT NULL DEFAULT 0,
    "topicCount" INTEGER NOT NULL DEFAULT 0,
    "questionsSeen" INTEGER NOT NULL DEFAULT 0,
    "correctCount" INTEGER NOT NULL DEFAULT 0,
    "notLearnedCount" INTEGER NOT NULL DEFAULT 0,
    "lastUpdated" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "depth_maps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "spaced_repetition_queue" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "testQuestionId" TEXT,
    "intervalDays" INTEGER NOT NULL DEFAULT 3,
    "repetitionNumber" INTEGER NOT NULL DEFAULT 1,
    "easeFactor" DOUBLE PRECISION NOT NULL DEFAULT 2.5,
    "nextDueDate" DATE NOT NULL,
    "lastReviewedDate" DATE,
    "status" "SRQStatus" NOT NULL DEFAULT 'pending',

    CONSTRAINT "spaced_repetition_queue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "revision_sessions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "weeklyTestId" TEXT,
    "sessionType" "RevisionSessionType" NOT NULL DEFAULT 'post_test',
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "revision_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "revision_items" (
    "id" TEXT NOT NULL,
    "revisionSessionId" TEXT NOT NULL,
    "testQuestionId" TEXT NOT NULL,
    "reExplanationText" TEXT NOT NULL,
    "reTestQuestion" TEXT NOT NULL,
    "reTestAnswer" TEXT NOT NULL,
    "outcome" "RevisionOutcome",
    "answeredAt" TIMESTAMP(3),

    CONSTRAINT "revision_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "learn_next_suggestions" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "baseId" TEXT NOT NULL,
    "suggestedTopic" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "sourceUrl" TEXT,
    "suggestionType" "SuggestionType" NOT NULL DEFAULT 'adjacent_topic',
    "dismissed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "learn_next_suggestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "topicId" TEXT,
    "baseId" TEXT,
    "notificationType" "NotificationType" NOT NULL,
    "message" TEXT NOT NULL,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "scheduledFor" TIMESTAMP(3) NOT NULL,
    "sentAt" TIMESTAMP(3),

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "weekly_digests" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "weekStart" DATE NOT NULL,
    "topicsLogged" INTEGER NOT NULL DEFAULT 0,
    "testsCompleted" INTEGER NOT NULL DEFAULT 0,
    "questionsCorrect" INTEGER NOT NULL DEFAULT 0,
    "topicsMastered" INTEGER NOT NULL DEFAULT 0,
    "topicsSlipping" INTEGER NOT NULL DEFAULT 0,
    "topicsNew" INTEGER NOT NULL DEFAULT 0,
    "generatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "weekly_digests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "test_questions_topicId_scopingContext_isPool_idx" ON "test_questions"("topicId", "scopingContext", "isPool");

-- CreateIndex
CREATE INDEX "test_questions_baseId_isPool_createdAt_idx" ON "test_questions"("baseId", "isPool", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "test_questions_topicId_scopingContext_conceptTag_key" ON "test_questions"("topicId", "scopingContext", "conceptTag");

-- CreateIndex
CREATE UNIQUE INDEX "depth_maps_userId_baseId_key" ON "depth_maps"("userId", "baseId");

-- CreateIndex
CREATE INDEX "spaced_repetition_queue_userId_nextDueDate_status_idx" ON "spaced_repetition_queue"("userId", "nextDueDate", "status");

-- CreateIndex
CREATE INDEX "learn_next_suggestions_baseId_suggestionType_dismissed_idx" ON "learn_next_suggestions"("baseId", "suggestionType", "dismissed");

-- CreateIndex
CREATE UNIQUE INDEX "learn_next_suggestions_baseId_suggestedTopic_key" ON "learn_next_suggestions"("baseId", "suggestedTopic");

-- CreateIndex
CREATE INDEX "notifications_userId_read_scheduledFor_idx" ON "notifications"("userId", "read", "scheduledFor");

-- CreateIndex
CREATE UNIQUE INDEX "weekly_digests_userId_weekStart_key" ON "weekly_digests"("userId", "weekStart");

-- AddForeignKey
ALTER TABLE "bases" ADD CONSTRAINT "bases_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "topics" ADD CONSTRAINT "topics_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "topics" ADD CONSTRAINT "topics_baseId_fkey" FOREIGN KEY ("baseId") REFERENCES "bases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "weekly_tests" ADD CONSTRAINT "weekly_tests_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "test_questions" ADD CONSTRAINT "test_questions_weeklyTestId_fkey" FOREIGN KEY ("weeklyTestId") REFERENCES "weekly_tests"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "test_questions" ADD CONSTRAINT "test_questions_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "topics"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "test_questions" ADD CONSTRAINT "test_questions_baseId_fkey" FOREIGN KEY ("baseId") REFERENCES "bases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "depth_maps" ADD CONSTRAINT "depth_maps_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "depth_maps" ADD CONSTRAINT "depth_maps_baseId_fkey" FOREIGN KEY ("baseId") REFERENCES "bases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "spaced_repetition_queue" ADD CONSTRAINT "spaced_repetition_queue_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "spaced_repetition_queue" ADD CONSTRAINT "spaced_repetition_queue_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "topics"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "spaced_repetition_queue" ADD CONSTRAINT "spaced_repetition_queue_testQuestionId_fkey" FOREIGN KEY ("testQuestionId") REFERENCES "test_questions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_sessions" ADD CONSTRAINT "revision_sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_sessions" ADD CONSTRAINT "revision_sessions_weeklyTestId_fkey" FOREIGN KEY ("weeklyTestId") REFERENCES "weekly_tests"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_items" ADD CONSTRAINT "revision_items_revisionSessionId_fkey" FOREIGN KEY ("revisionSessionId") REFERENCES "revision_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "revision_items" ADD CONSTRAINT "revision_items_testQuestionId_fkey" FOREIGN KEY ("testQuestionId") REFERENCES "test_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learn_next_suggestions" ADD CONSTRAINT "learn_next_suggestions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learn_next_suggestions" ADD CONSTRAINT "learn_next_suggestions_baseId_fkey" FOREIGN KEY ("baseId") REFERENCES "bases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "weekly_digests" ADD CONSTRAINT "weekly_digests_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
