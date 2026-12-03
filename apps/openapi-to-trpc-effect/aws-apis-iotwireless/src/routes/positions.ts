import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetPositionResponseSchema,
  PositionCoordinateValueSchema,
  UpdatePositionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  getPositionsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.isPattern(
              /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
            ),
          ),
          resourceType: Schema.Literals(['WirelessDevice', 'WirelessGateway']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPositionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPositionsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.isPattern(
              /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
            ),
          ),
          resourceType: Schema.Literals(['WirelessDevice', 'WirelessGateway']),
          Position: Schema.Array(PositionCoordinateValueSchema).annotate({
            description: 'The position information of the resource.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePositionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
