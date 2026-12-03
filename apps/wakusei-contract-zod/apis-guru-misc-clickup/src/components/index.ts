import * as z from 'zod'

export const QuestionsCollectionSchema = z.any()

export type QuestionsCollectionSchema = z.infer<typeof QuestionsCollectionSchema>
