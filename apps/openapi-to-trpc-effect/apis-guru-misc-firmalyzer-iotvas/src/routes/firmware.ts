import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfigIssueSchema,
  CryptoKeySchema,
  DefaultAccountSchema,
  ExpiredCertSchema,
  FirmwareRiskSchema,
  WeakCertSchema,
} from '../components'

const t = initTRPC.create()

export const firmwareRouter = t.router({
  getFirmwareFirmwareHashAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DefaultAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashConfigIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'aa96e4d41a4b0ceb3f1ae4d94f3cb445621b9501e3a9c69e6b9eb37c5888a03c',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConfigIssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashExpiredCerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'ac7c090c34338ea6a3b335004755e24578e7e4eee739c5c33736f0822b64907e',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExpiredCertSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashPrivateKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              '90e3e68e1c61850f20c50e551816d47d484d7feb46890f5bc0a0e0dab3e3ba0b',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CryptoKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashRisk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirmwareRiskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashWeakCerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              '52841661d61e00649451cc471e9b56d169df8041926b1252bb3fd0710c27b12c',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WeakCertSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFirmwareFirmwareHashWeakKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              '852031776c09f8152c90496f2c3fac85b46a938d20612d7fc03eea8aab46f23e',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CryptoKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
