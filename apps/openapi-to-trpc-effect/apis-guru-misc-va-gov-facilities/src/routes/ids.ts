import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FacilitiesIdsResponseSchema } from '../components'

const t = initTRPC.create()

export const idsRouter = t.router({
  getIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['health', 'cemetery', 'benefits', 'vet_center']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FacilitiesIdsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
