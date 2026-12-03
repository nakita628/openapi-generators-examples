import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImagePredictionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postProjectIdClassifyIterationsPublishedNameImage: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameImageNostore: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrl: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrlNostore: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImage: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImageNostore: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrl: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrlNostore: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
