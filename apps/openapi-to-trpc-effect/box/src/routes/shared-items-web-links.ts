import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebLinkSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsWebLinksRouter = t.router({
  getSharedItemsWebLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
