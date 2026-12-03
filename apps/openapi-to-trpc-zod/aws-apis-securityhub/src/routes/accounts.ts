import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeHubResponseSchema,
  DisableSecurityHubResponseSchema,
  EnableSecurityHubResponseSchema,
  TagValueSchema,
  UpdateSecurityHubConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        HubArn: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
      }),
    )
    .output(DescribeHubResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(
      z.object({
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'The tags to add to the hub resource when you enable Security Hub.',
          })
          .exactOptional(),
        EnableDefaultStandards: z
          .boolean()
          .meta({
            description:
              'Whether to enable the security standards that Security Hub has designated as automatically enabled. If you do not provide a value for <code>EnableDefaultStandards</code>, it is set to <code>true</code>. To not enable the automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.',
          })
          .exactOptional(),
        ControlFindingGenerator: z
          .enum(['STANDARD_CONTROL', 'SECURITY_CONTROL'])
          .meta({
            description:
              "<p>This field, used when enabling Security Hub, specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>The value for this field in a member account matches the value in the administrator account. For accounts that aren't part of an organization, the default value of this field is <code>SECURITY_CONTROL</code> if you enabled Security Hub on or after February 23, 2023.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(EnableSecurityHubResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccounts: t.procedure.output(DisableSecurityHubResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccounts: t.procedure
    .input(
      z.object({
        AutoEnableControls: z
          .boolean()
          .meta({
            description:
              '<p>Whether to automatically enable new controls when they are added to standards that are enabled.</p> <p>By default, this is set to <code>true</code>, and new controls are enabled automatically. To not automatically enable new controls, set this to <code>false</code>. </p>',
          })
          .exactOptional(),
        ControlFindingGenerator: z
          .enum(['STANDARD_CONTROL', 'SECURITY_CONTROL'])
          .meta({
            description:
              '<p>Updates whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>For accounts that are part of an organization, this value can only be updated in the administrator account.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSecurityHubConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
