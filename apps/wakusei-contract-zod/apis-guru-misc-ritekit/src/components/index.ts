import * as z from 'zod'

export const EmojisSchema = z.any()

export type EmojisSchema = z.infer<typeof EmojisSchema>

export const HashtagsSchema = z.any()

export type HashtagsSchema = z.infer<typeof HashtagsSchema>

export const ImagesSchema = z.any()

export type ImagesSchema = z.infer<typeof ImagesSchema>

export const InstagramSchema = z.any()

export type InstagramSchema = z.infer<typeof InstagramSchema>

export const LinkShorteningSchema = z.any()

export type LinkShorteningSchema = z.infer<typeof LinkShorteningSchema>
