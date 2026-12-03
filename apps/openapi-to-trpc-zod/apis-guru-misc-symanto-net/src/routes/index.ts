import { initTRPC } from '@trpc/server'
import { communicationRouter } from './communication'
import { ekmanEmotionRouter } from './ekman-emotion'
import { emotionRouter } from './emotion'
import { languageDetectionRouter } from './language-detection'
import { personalityRouter } from './personality'
import { sentimentRouter } from './sentiment'
import { topicSentimentRouter } from './topic-sentiment'

const t = initTRPC.create()

export const appRouter = t.router({
  communication: communicationRouter,
  ekmanEmotion: ekmanEmotionRouter,
  emotion: emotionRouter,
  languageDetection: languageDetectionRouter,
  personality: personalityRouter,
  sentiment: sentimentRouter,
  topicSentiment: topicSentimentRouter,
})
