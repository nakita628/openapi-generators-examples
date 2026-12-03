import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The name of the provisioning template.'),
      'description?': type('string')
        .and(/[^\p{C}]*/u)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The description of the provisioning template.'),
      templateBody: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The JSON formatted contents of the provisioning template.'),
      'enabled?': type('boolean').describe(
        'True to enable the provisioning template, otherwise false.',
      ),
      provisioningRoleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        ),
      'preProvisioningHook?': type({
        'payloadVersion?': type(PayloadVersionSchema).and(
          type('unknown').describe(
            '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
        'targetArn?': type(TargetArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
      }).describe(
        'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      'type?': type("'FLEET_PROVISIONING' | 'JITP'").describe(
        'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'setAsDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      templateBody: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The JSON formatted contents of the provisioning template.'),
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'description?': type('string')
        .and(/[^\p{C}]*/u)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The description of the provisioning template.'),
      'enabled?': type('boolean').describe(
        'True to enable the provisioning template, otherwise false.',
      ),
      'defaultVersionId?': type('number.integer').describe(
        'The ID of the default provisioning template version.',
      ),
      'provisioningRoleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        ),
      'preProvisioningHook?': type({
        'payloadVersion?': type(PayloadVersionSchema).and(
          type('unknown').describe(
            '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
        'targetArn?': type(TargetArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
      }).describe(
        'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
      ),
      'removePreProvisioningHook?': type('boolean').describe(
        'Removes pre-provisioning hook template.',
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      versionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      versionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeleteProvisioningTemplateVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
