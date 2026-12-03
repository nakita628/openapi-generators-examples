import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateProvisioningClaimResponseSchema,
  CreateProvisioningTemplateResponseSchema,
  CreateProvisioningTemplateVersionResponseSchema,
  DeleteProvisioningTemplateResponseSchema,
  DeleteProvisioningTemplateVersionResponseSchema,
  DescribeProvisioningTemplateResponseSchema,
  DescribeProvisioningTemplateVersionResponseSchema,
  ListProvisioningTemplateVersionsResponseSchema,
  ListProvisioningTemplatesResponseSchema,
  PayloadVersionSchema,
  TagSchema,
  TargetArnSchema,
  UpdateProvisioningTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const provisioningTemplatesRouter = t.router({
  postProvisioningTemplatesTemplateNameProvisioningClaim: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    )
    .output(CreateProvisioningClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplates: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProvisioningTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningTemplates: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36)
          .meta({ description: 'The name of the provisioning template.' }),
        description: z
          .string()
          .regex(/[^\p{C}]*/u)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the provisioning template.' })
          .exactOptional(),
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
        enabled: z
          .boolean()
          .meta({ description: 'True to enable the provisioning template, otherwise false.' })
          .exactOptional(),
        provisioningRoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          }),
        preProvisioningHook: z
          .object({
            payloadVersion: z
              .intersection(
                PayloadVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
            targetArn: z
              .intersection(
                TargetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
        type: z
          .enum(['FLEET_PROVISIONING', 'JITP'])
          .meta({
            description:
              'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateProvisioningTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateNameVersions: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProvisioningTemplateVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningTemplatesTemplateNameVersions: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        setAsDefault: z.boolean().exactOptional(),
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
      }),
    )
    .output(CreateProvisioningTemplateVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateName: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    )
    .output(DescribeProvisioningTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvisioningTemplatesTemplateName: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
      }),
    )
    .output(DeleteProvisioningTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvisioningTemplatesTemplateName: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        description: z
          .string()
          .regex(/[^\p{C}]*/u)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the provisioning template.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'True to enable the provisioning template, otherwise false.' })
          .exactOptional(),
        defaultVersionId: z
          .int()
          .meta({ description: 'The ID of the default provisioning template version.' })
          .exactOptional(),
        provisioningRoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          })
          .exactOptional(),
        preProvisioningHook: z
          .object({
            payloadVersion: z
              .intersection(
                PayloadVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
            targetArn: z
              .intersection(
                TargetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          })
          .exactOptional(),
        removePreProvisioningHook: z
          .boolean()
          .meta({ description: 'Removes pre-provisioning hook template.' })
          .exactOptional(),
      }),
    )
    .output(UpdateProvisioningTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateNameVersionsVersionId: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        versionId: z.int(),
      }),
    )
    .output(DescribeProvisioningTemplateVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvisioningTemplatesTemplateNameVersionsVersionId: t.procedure
    .input(
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        versionId: z.int(),
      }),
    )
    .output(DeleteProvisioningTemplateVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
