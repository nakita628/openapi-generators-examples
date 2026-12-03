import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateJobTemplateResponseSchema,
  DeleteJobTemplateResponseSchema,
  DescribeJobTemplateResponseSchema,
  JobDriverSchema,
  ListJobTemplatesResponseSchema,
  ParametricConfigurationOverridesSchema,
  ParametricIAMRoleArnSchema,
  ParametricReleaseLabelSchema,
  StringEmpty256Schema,
  TagMapSchema,
  TemplateParameterConfigurationMapSchema,
} from '../components'

const t = initTRPC.create()

export const jobtemplatesRouter = t.router({
  getJobtemplates: t.procedure
    .input(
      v.partial(
        v.object({
          createdAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          maxResults: v.pipe(v.number(), v.integer()),
          nextToken: v.pipe(
            v.string(),
            v.regex(/.*\S.*/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    )
    .output(ListJobTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobtemplates: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/#A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The specified name of the job template.'),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client token of the job template.'),
        ),
        jobTemplateData: v.pipe(
          v.partial(
            v.object({
              executionRoleArn: v.intersect([
                ParametricIAMRoleArnSchema,
                v.pipe(v.any(), v.description('The execution role ARN of the job run.')),
              ]),
              releaseLabel: v.intersect([
                ParametricReleaseLabelSchema,
                v.pipe(v.any(), v.description(' The release version of Amazon EMR.')),
              ]),
              configurationOverrides: v.intersect([
                ParametricConfigurationOverridesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The configuration settings that are used to override defaults configuration.',
                  ),
                ),
              ]),
              jobDriver: JobDriverSchema,
              parameterConfiguration: v.intersect([
                TemplateParameterConfigurationMapSchema,
                v.pipe(
                  v.any(),
                  v.description('The configuration of parameters existing in the job template.'),
                ),
              ]),
              jobTags: v.intersect([
                TagMapSchema,
                v.pipe(
                  v.any(),
                  v.description('The tags assigned to jobs started using the job template.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The values of StartJobRun API requests used in job runs started using the job template.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringEmpty256Schema),
            v.description('The tags that are associated with the job template.'),
          ),
        ),
        kmsKeyArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
              ),
              v.minCodePoints(3),
              v.maxCodePoints(2048),
            ),
            v.description('The KMS key ARN used to encrypt the job template.'),
          ),
        ),
      }),
    )
    .output(CreateJobTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobtemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(DescribeJobTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobtemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(DeleteJobTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
