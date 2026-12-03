import { os } from '@orpc/server'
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

export const postProvisioningTemplatesTemplateNameProvisioningClaim = os
  .route({
    method: 'POST',
    path: '/provisioning-templates/{templateName}/provisioning-claim',
    description:
      '<p>Creates a provisioning claim.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningClaim</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvisioningTemplates = os
  .route({
    method: 'GET',
    path: '/provisioning-templates',
    description:
      '<p>Lists the provisioning templates in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListProvisioningTemplates</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListProvisioningTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvisioningTemplates = os
  .route({
    method: 'POST',
    path: '/provisioning-templates',
    description:
      '<p>Creates a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningTemplate</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvisioningTemplatesTemplateNameVersions = os
  .route({
    method: 'GET',
    path: '/provisioning-templates/{templateName}/versions',
    description:
      '<p>A list of provisioning template versions.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListProvisioningTemplateVersions</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      templateName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(36),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListProvisioningTemplateVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvisioningTemplatesTemplateNameVersions = os
  .route({
    method: 'POST',
    path: '/provisioning-templates/{templateName}/versions',
    description:
      '<p>Creates a new version of a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningTemplateVersion</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      templateName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(36),
      setAsDefault: z.stringbool().exactOptional(),
      templateBody: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(10240)
        .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
    }),
  )
  .output(CreateProvisioningTemplateVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvisioningTemplatesTemplateName = os
  .route({
    method: 'GET',
    path: '/provisioning-templates/{templateName}',
    description:
      '<p>Returns information about a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeProvisioningTemplate</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvisioningTemplatesTemplateName = os
  .route({
    method: 'DELETE',
    path: '/provisioning-templates/{templateName}',
    description:
      '<p>Deletes a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteProvisioningTemplate</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProvisioningTemplatesTemplateName = os
  .route({
    method: 'PATCH',
    path: '/provisioning-templates/{templateName}',
    description:
      '<p>Updates a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateProvisioningTemplate</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvisioningTemplatesTemplateNameVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/provisioning-templates/{templateName}/versions/{versionId}',
    description:
      '<p>Returns information about a provisioning template version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeProvisioningTemplateVersion</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      templateName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(36),
      versionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DescribeProvisioningTemplateVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvisioningTemplatesTemplateNameVersionsVersionId = os
  .route({
    method: 'DELETE',
    path: '/provisioning-templates/{templateName}/versions/{versionId}',
    description:
      '<p>Deletes a provisioning template version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteProvisioningTemplateVersion</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      templateName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(36),
      versionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeleteProvisioningTemplateVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
