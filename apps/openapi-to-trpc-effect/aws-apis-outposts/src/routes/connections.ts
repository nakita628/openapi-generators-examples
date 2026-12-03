import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetConnectionResponseSchema, StartConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConnectionId: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9+\/=]{1,1024}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceSerialNumber: Schema.String.check(
            Schema.isPattern(/^(\w+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: ' The serial number of the dongle. ' }),
          AssetId: Schema.String.check(
            Schema.isPattern(/^(\w+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: ' The ID of the Outpost server. ' }),
          ClientPublicKey: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\/+]{43}=$/),
            Schema.makeFilter((input) => [...input].length === 44, {
              expected: 'a string of 44 characters',
            }),
          ).annotate({ description: ' The public key of the client. ' }),
          NetworkInterfaceDeviceIndex: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).annotate({
            description: ' The device index of the network interface on the Outpost server. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
