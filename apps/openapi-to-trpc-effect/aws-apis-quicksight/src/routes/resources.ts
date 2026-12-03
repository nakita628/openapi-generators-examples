import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesResourceArnTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ResourceArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesResourceArnTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String,
          Tags: Schema.Array(TagSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(200))
            .annotate({
              description:
                'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesResourceArnTagsKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String,
          keys: Schema.Array(TagKeySchema).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
