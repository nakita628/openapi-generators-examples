import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsUserLdapApiV1Config: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ configID: z.string() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      z.object({
        configID: z.string().regex(/^.*$/).default(''),
        showPassword: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      z.object({
        configID: z.string().regex(/^.*$/).default(''),
        configData: z.record(z.string(), z.object({})).meta({ description: 'New config' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(z.object({ configID: z.string().regex(/^.*$/).default('') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTest: t.procedure
    .input(z.object({ configID: z.string().regex(/^.*$/).default('') }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ success: z.boolean(), message: z.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopy: t.procedure
    .input(z.object({ configID: z.string().regex(/^.*$/).default('') }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ configID: z.string() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardAction: t.procedure
    .input(
      z.object({
        configID: z.string(),
        wizardAction: z.string(),
        loginName: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Login name to test for testLoginName action' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            changes: z.record(
              z.string(),
              z.union([
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                z.string(),
                z.array(
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                ),
                z.array(z.string()),
              ]),
            ),
            options: z.record(z.string(), z.array(z.string())).exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardClearMappings: t.procedure
    .input(
      z.object({
        subject: z
          .enum(['user', 'group'])
          .meta({ description: 'Whether to clear group or user mappings' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
