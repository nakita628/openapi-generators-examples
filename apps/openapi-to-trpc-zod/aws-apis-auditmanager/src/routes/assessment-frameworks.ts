import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAssessmentFrameworkControlSetSchema,
  CreateAssessmentFrameworkResponseSchema,
  DeleteAssessmentFrameworkResponseSchema,
  GetAssessmentFrameworkResponseSchema,
  StartAssessmentFrameworkShareResponseSchema,
  TagValueSchema,
  UpdateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentFrameworksRouter = t.router({
  postAssessmentFrameworks: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[^\\]*$/)
          .min(1)
          .max(300)
          .meta({ description: ' The name of the new custom framework. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(1000)
          .meta({ description: ' An optional description for the new custom framework. ' })
          .exactOptional(),
        complianceType: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(100)
          .meta({
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          })
          .exactOptional(),
        controlSets: z
          .array(CreateAssessmentFrameworkControlSetSchema)
          .min(1)
          .meta({ description: ' The control sets that are associated with the framework. ' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tags that are associated with the framework. ' })
          .exactOptional(),
      }),
    )
    .output(CreateAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentFrameworksFrameworkId: t.procedure
    .input(
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(GetAssessmentFrameworkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworksFrameworkId: t.procedure
    .input(
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        name: z
          .string()
          .regex(/^[^\\]*$/)
          .min(1)
          .max(300)
          .meta({ description: ' The name of the framework to be updated. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(1000)
          .meta({ description: ' The description of the updated framework. ' })
          .exactOptional(),
        complianceType: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(100)
          .meta({
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          })
          .exactOptional(),
        controlSets: z
          .array(UpdateAssessmentFrameworkControlSetSchema)
          .min(1)
          .meta({ description: ' The control sets that are associated with the framework. ' }),
      }),
    )
    .output(UpdateAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentFrameworksFrameworkId: t.procedure
    .input(
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(DeleteAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentFrameworksFrameworkIdShareRequests: t.procedure
    .input(
      z.object({
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        destinationAccount: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: ' The Amazon Web Services account of the recipient. ' }),
        destinationRegion: z
          .string()
          .regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)
          .meta({ description: ' The Amazon Web Services Region of the recipient. ' }),
        comment: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(500)
          .meta({ description: ' An optional comment from the sender about the share request. ' })
          .exactOptional(),
      }),
    )
    .output(StartAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
