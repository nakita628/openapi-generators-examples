import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  postPositions: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointPostPositionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePositionsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointDeletePositionsIDSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPositionsID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointPatchPositionsIDSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
