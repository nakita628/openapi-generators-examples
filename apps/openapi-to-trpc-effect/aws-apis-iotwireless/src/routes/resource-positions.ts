import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResourcePositionResponseSchema,
  UpdateResourcePositionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcePositionsRouter = t.router({
  getResourcePositionsResourceIdentifierResourceType: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetResourcePositionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcePositionsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.isPattern(
              /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
            ),
          ),
          resourceType: Schema.Literals(['WirelessDevice', 'WirelessGateway']),
          GeoJsonPayload: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateResourcePositionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
