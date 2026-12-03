import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const provisioningTemplatesRouter = t.router({
  postProvisioningTemplatesTemplateNameProvisioningClaim: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListProvisioningTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateNameVersions: t.procedure
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListProvisioningTemplateVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningTemplatesTemplateNameVersions: t.procedure
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        setAsDefault: v.optional(v.boolean()),
        templateBody: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
          v.description('The JSON formatted contents of the provisioning template.'),
        ),
      }),
    )
    .output(CreateProvisioningTemplateVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvisioningTemplatesTemplateName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvisioningTemplatesTemplateName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateNameVersionsVersionId: t.procedure
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        versionId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DescribeProvisioningTemplateVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvisioningTemplatesTemplateNameVersionsVersionId: t.procedure
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        versionId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DeleteProvisioningTemplateVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
