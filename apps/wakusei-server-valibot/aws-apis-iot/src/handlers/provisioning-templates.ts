import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      templateName: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('The name of the provisioning template.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{C}]*/u), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The description of the provisioning template.'),
        ),
      ),
      templateBody: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
        v.description('The JSON formatted contents of the provisioning template.'),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True to enable the provisioning template, otherwise false.'),
        ),
      ),
      provisioningRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        ),
      ),
      preProvisioningHook: v.optional(
        v.pipe(
          v.partial(
            v.object({
              payloadVersion: v.intersect([
                PayloadVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  ),
                ),
              ]),
              targetArn: v.intersect([
                TargetArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description(
            '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['FLEET_PROVISIONING', 'JITP']),
          v.description(
            'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
          ),
        ),
      ),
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
      setAsDefault: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      templateBody: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
        v.description('The JSON formatted contents of the provisioning template.'),
      ),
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{C}]*/u), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The description of the provisioning template.'),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True to enable the provisioning template, otherwise false.'),
        ),
      ),
      defaultVersionId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the default provisioning template version.'),
        ),
      ),
      provisioningRoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          ),
        ),
      ),
      preProvisioningHook: v.optional(
        v.pipe(
          v.partial(
            v.object({
              payloadVersion: v.intersect([
                PayloadVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  ),
                ),
              ]),
              targetArn: v.intersect([
                TargetArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          ),
        ),
      ),
      removePreProvisioningHook: v.optional(
        v.pipe(v.boolean(), v.description('Removes pre-provisioning hook template.')),
      ),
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
      versionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      templateName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
      versionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeleteProvisioningTemplateVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
