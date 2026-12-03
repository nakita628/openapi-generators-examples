import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getCreativesCrvId: t.procedure.input(z.object({ crv_id: CrvIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCreativesCrvId: t.procedure
    .input(
      z.object({
        crv_id: CrvIdSchema,
        from: FromAttributeSchema.exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
