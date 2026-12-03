import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreativeWritableSchema,
  CrvIdSchema,
  FromAttributeSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
} from '../components'

const t = initTRPC.create()

export const creativesRouter = t.router({
  postCreatives: t.procedure.input(CreativeWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCreativesCrvId: t.procedure.input(v.object({ crv_id: CrvIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCreativesCrvId: t.procedure
    .input(
      v.object({
        crv_id: CrvIdSchema,
        from: v.optional(FromAttributeSchema),
        description: v.optional(ResourceDescriptionSchema),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
