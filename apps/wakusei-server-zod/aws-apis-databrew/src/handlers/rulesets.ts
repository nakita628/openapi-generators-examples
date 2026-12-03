import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateRulesetResponseSchema,
  DeleteRulesetResponseSchema,
  DescribeRulesetResponseSchema,
  ListRulesetsResponseSchema,
  RuleSchema,
  TagValueSchema,
  UpdateRulesetResponseSchema,
} from '../components'

export const getRulesets = os
  .route({
    method: 'GET',
    path: '/rulesets',
    description:
      'List all rulesets available in the current account or rulesets associated with a specific resource (dataset).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      targetArn: z.string().min(20).max(2048).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().min(1).max(2000).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListRulesetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesets = os
  .route({
    method: 'POST',
    path: '/rulesets',
    description:
      'Creates a new ruleset that can be used in a profile job to validate the data quality of a dataset.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
      Description: z
        .string()
        .max(1024)
        .meta({ description: 'The description of the ruleset.' })
        .exactOptional(),
      TargetArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
        }),
      Rules: z
        .array(RuleSchema)
        .min(1)
        .meta({
          description:
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
        }),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Metadata tags to apply to the ruleset.' })
        .exactOptional(),
    }),
  )
  .output(CreateRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesetsName = os
  .route({
    method: 'GET',
    path: '/rulesets/{name}',
    description: 'Retrieves detailed information about the ruleset.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(255) }))
  .output(DescribeRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesetsName = os
  .route({
    method: 'PUT',
    path: '/rulesets/{name}',
    description: 'Updates specified ruleset.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().min(1).max(255),
      Description: z
        .string()
        .max(1024)
        .meta({ description: 'The description of the ruleset.' })
        .exactOptional(),
      Rules: z
        .array(RuleSchema)
        .min(1)
        .meta({
          description:
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
        }),
    }),
  )
  .output(UpdateRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesetsName = os
  .route({
    method: 'DELETE',
    path: '/rulesets/{name}',
    description: 'Deletes a ruleset.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(255) }))
  .output(DeleteRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
