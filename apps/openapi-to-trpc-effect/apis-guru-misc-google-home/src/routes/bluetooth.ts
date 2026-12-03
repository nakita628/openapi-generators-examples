import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChangeDiscoverabilityRequestSchema,
  Example110Schema,
  Example111Schema,
  Example112Schema,
  ForgetpaireddeviceRequestSchema,
  PairwithSpeakerRequestSchema,
  ScanfordevicesRequestSchema,
} from '../components'

const t = initTRPC.create()

export const bluetoothRouter = t.router({
  postBluetoothBond: t.procedure
    .input(Schema.toStandardSchemaV1(ForgetpaireddeviceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBluetoothConnect: t.procedure
    .input(Schema.toStandardSchemaV1(PairwithSpeakerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBluetoothDiscovery: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeDiscoverabilityRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBluetoothGetBonded: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Example111Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBluetoothScan: t.procedure
    .input(Schema.toStandardSchemaV1(ScanfordevicesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBluetoothScanResults: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Example112Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBluetoothStatus: t.procedure.output(Schema.toStandardSchemaV1(Example110Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
