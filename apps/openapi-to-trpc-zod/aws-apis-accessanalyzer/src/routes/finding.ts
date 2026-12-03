import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CriterionSchema,
  FindingIdSchema,
  GetFindingResponseSchema,
  ListFindingsResponseSchema,
  OrderBySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const findingRouter = t.router({
  getFindingIdAnalyzerArn: t.procedure
    .input(
      z.object({
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        id: z.string(),
      }),
    )
    .output(GetFindingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFinding: t.procedure
    .input(
      z.object({
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
          }),
        status: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({
            description:
              'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
          }),
        ids: z
          .array(FindingIdSchema)
          .meta({ description: 'The IDs of the findings to update.' })
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .meta({ description: 'The ARN of the resource identified in the finding.' })
          .exactOptional(),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinding: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
          }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'A filter to match for the findings to return.' })
          .exactOptional(),
        sort: z
          .object({
            attributeName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the attribute to sort on.' }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z.any().meta({ description: 'The sort order, ascending or descending.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The criteria used to sort.' })
          .exactOptional(),
      }),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
