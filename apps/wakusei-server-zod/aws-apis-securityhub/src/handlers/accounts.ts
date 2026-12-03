import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeHubResponseSchema,
  DisableSecurityHubResponseSchema,
  EnableSecurityHubResponseSchema,
  TagValueSchema,
  UpdateSecurityHubConfigurationResponseSchema,
} from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    description:
      'Returns details about the Hub resource in your account, including the <code>HubArn</code> and the time when you enabled Security Hub.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      HubArn: z
        .string()
        .regex(/.*\S.*/)
        .exactOptional(),
    }),
  )
  .output(DescribeHubResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    description:
      '<p>Enables Security Hub for your account in the current Region or the Region you specify in the request.</p> <p>When you enable Security Hub, you grant to Security Hub the permissions necessary to gather findings from other services that are integrated with Security Hub.</p> <p>When you use the <code>EnableSecurityHub</code> operation to enable Security Hub, you also automatically enable the following standards:</p> <ul> <li> <p>Center for Internet Security (CIS) Amazon Web Services Foundations Benchmark v1.2.0</p> </li> <li> <p>Amazon Web Services Foundational Security Best Practices</p> </li> </ul> <p>Other standards are not automatically enabled. </p> <p>To opt out of automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.</p> <p>After you enable Security Hub, to enable a standard, use the <code>BatchEnableStandards</code> operation. To disable a standard, use the <code>BatchDisableStandards</code> operation.</p> <p>To learn more, see the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-settingup.html">setup information</a> in the <i>Security Hub User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags to add to the hub resource when you enable Security Hub.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccounts = os
  .route({
    method: 'DELETE',
    path: '/accounts',
    description:
      "<p>Disables Security Hub in your account only in the current Region. To disable Security Hub in all Regions, you must submit one request per Region where you have enabled Security Hub.</p> <p>When you disable Security Hub for an administrator account, it doesn't disable Security Hub for any associated member accounts.</p> <p>When you disable Security Hub, your existing findings and insights and any Security Hub configuration settings are deleted after 90 days and cannot be recovered. Any standards that were enabled are disabled, and your administrator and member account associations are removed.</p> <p>If you want to save your existing findings, you must export them before you disable Security Hub.</p>",
    successDescription: 'Success',
  })
  .output(DisableSecurityHubResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccounts = os
  .route({
    method: 'PATCH',
    path: '/accounts',
    description: 'Updates configuration options for Security Hub.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
