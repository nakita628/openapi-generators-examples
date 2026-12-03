import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HubArn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/.*\S.*/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeHubResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'The tags to add to the hub resource when you enable Security Hub.',
            }),
          ),
          EnableDefaultStandards: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to enable the security standards that Security Hub has designated as automatically enabled. If you do not provide a value for <code>EnableDefaultStandards</code>, it is set to <code>true</code>. To not enable the automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.',
            }),
          ),
          ControlFindingGenerator: Schema.optionalKey(
            Schema.Literals(['STANDARD_CONTROL', 'SECURITY_CONTROL']).annotate({
              description:
                "<p>This field, used when enabling Security Hub, specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>The value for this field in a member account matches the value in the administrator account. For accounts that aren't part of an organization, the default value of this field is <code>SECURITY_CONTROL</code> if you enabled Security Hub on or after February 23, 2023.</p>",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableSecurityHubResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccounts: t.procedure
    .output(Schema.toStandardSchemaV1(DisableSecurityHubResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AutoEnableControls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '<p>Whether to automatically enable new controls when they are added to standards that are enabled.</p> <p>By default, this is set to <code>true</code>, and new controls are enabled automatically. To not automatically enable new controls, set this to <code>false</code>. </p>',
            }),
          ),
          ControlFindingGenerator: Schema.optionalKey(
            Schema.Literals(['STANDARD_CONTROL', 'SECURITY_CONTROL']).annotate({
              description:
                '<p>Updates whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>For accounts that are part of an organization, this value can only be updated in the administrator account.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSecurityHubConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
