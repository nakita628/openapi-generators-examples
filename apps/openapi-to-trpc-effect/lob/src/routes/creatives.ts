import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreativeWritableSchema,
  CrvIdSchema,
  FromAttributeSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
} from '../components'

const t = initTRPC.create()

export const creativesRouter = t.router({
  postCreatives: t.procedure
    .input(Schema.toStandardSchemaV1(CreativeWritableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreativesCrvId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ crv_id: CrvIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCreativesCrvId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crv_id: CrvIdSchema,
          from: Schema.optionalKey(FromAttributeSchema),
          description: Schema.optionalKey(ResourceDescriptionSchema),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
