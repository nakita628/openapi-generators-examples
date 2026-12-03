import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the new custom framework. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(' An optional description for the new custom framework. '),
          ),
        ),
        complianceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ),
        controlSets: v.pipe(
          v.pipe(v.array(CreateAssessmentFrameworkControlSetSchema), v.minLength(1)),
          v.description(' The control sets that are associated with the framework. '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags that are associated with the framework. '),
          ),
        ),
      }),
    )
    .output(CreateAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentFrameworksFrameworkId: t.procedure
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetAssessmentFrameworkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworksFrameworkId: t.procedure
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the framework to be updated. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(' The description of the updated framework. '),
          ),
        ),
        complianceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ),
        controlSets: v.pipe(
          v.pipe(v.array(UpdateAssessmentFrameworkControlSetSchema), v.minLength(1)),
          v.description(' The control sets that are associated with the framework. '),
        ),
      }),
    )
    .output(UpdateAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentFrameworksFrameworkId: t.procedure
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(DeleteAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentFrameworksFrameworkIdShareRequests: t.procedure
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        destinationAccount: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
          v.description(' The Amazon Web Services account of the recipient. '),
        ),
        destinationRegion: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)),
          v.description(' The Amazon Web Services Region of the recipient. '),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(500)),
            v.description(' An optional comment from the sender about the share request. '),
          ),
        ),
      }),
    )
    .output(StartAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
