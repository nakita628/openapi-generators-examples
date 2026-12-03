import * as v from 'valibot'

export const EmojisSchema = v.any()

export type EmojisSchema = v.InferOutput<typeof EmojisSchema>

export const HashtagsSchema = v.any()

export type HashtagsSchema = v.InferOutput<typeof HashtagsSchema>

export const ImagesSchema = v.any()

export type ImagesSchema = v.InferOutput<typeof ImagesSchema>

export const InstagramSchema = v.any()

export type InstagramSchema = v.InferOutput<typeof InstagramSchema>

export const LinkShorteningSchema = v.any()

export type LinkShorteningSchema = v.InferOutput<typeof LinkShorteningSchema>
