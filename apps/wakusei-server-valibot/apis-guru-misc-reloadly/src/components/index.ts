import * as v from 'valibot'

export const QuestionsCollectionSchema = v.any()

export type QuestionsCollectionSchema = v.InferOutput<typeof QuestionsCollectionSchema>
