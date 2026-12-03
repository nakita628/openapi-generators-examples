import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigurationSchema,
  CreateAccessPreviewResponseSchema,
  CriterionSchema,
  GetAccessPreviewResponseSchema,
  ListAccessPreviewFindingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessPreviewRouter = t.router({
  putAccessPreview: t.procedure
    .input(
      z.object({
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
          }),
        configurations: z
          .record(z.string(), ConfigurationSchema)
          .meta({
            description:
              'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
          }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .output(CreateAccessPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessPreviewAccessPreviewIdAnalyzerArn: t.procedure
    .input(
      z.object({
        accessPreviewId: z
          .string()
          .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      }),
    )
    .output(GetAccessPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessPreviewAccessPreviewId: t.procedure
    .input(
      z.object({
        accessPreviewId: z
          .string()
          .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
          }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'Criteria to filter the returned findings.' })
          .exactOptional(),
      }),
    )
    .output(ListAccessPreviewFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
