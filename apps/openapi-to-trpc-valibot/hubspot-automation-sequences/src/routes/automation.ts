import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
  PublicCreateSequenceResponseSchema,
  PublicSequenceEngagementTriggersRequestSchema,
  PublicSequenceEnrollmentLiteResponseSchema,
  PublicSequenceEnrollmentRequestSchema,
  PublicSequenceEnrollmentResponseSchema,
  PublicSequencePerformanceResponseSchema,
  PublicSequenceRequestSchema,
  PublicSequenceResponseSchema,
  PublicSequenceResponseV2Schema,
  PublicSequenceSettingsRequestSchema,
  PublicSequenceStepDependencyRequestSchema,
  PublicSequenceStepRequestSchema,
} from '../components'

const t = initTRPC.create()

export const automationRouter = t.router({
  getAutomationSequences202609: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponseWithTotalPublicSequenceLiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609Enrollments: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        contactId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
        senderAliasAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "An optional alias email address that can be used as the sender's address. It is a string.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        senderEmail: v.pipe(
          v.string(),
          v.description(
            'The email address of the sender responsible for the sequence enrollment. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
        sequenceId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicSequenceEnrollmentLiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609EnrollmentsContactContactId: t.procedure
    .input(v.object({ contactId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(PublicSequenceEnrollmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609ServiceaccountsEnrollments: t.procedure
    .input(PublicSequenceEnrollmentRequestSchema)
    .output(PublicSequenceEnrollmentLiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequences: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    )
    .output(CollectionResponseWithTotalPublicSequenceLiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609ServiceaccountsSequences: t.procedure
    .input(PublicSequenceRequestSchema)
    .output(PublicCreateSequenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(PublicSequenceResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      v.object({
        sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        dependencies: v.pipe(
          v.array(PublicSequenceStepDependencyRequestSchema),
          v.description(
            'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
        dynamic: v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the sequence is dynamic.'),
          v.metadata({ examples: [null] }),
        ),
        engagementTriggers: v.optional(PublicSequenceEngagementTriggersRequestSchema),
        folderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the folder where the sequence is stored. It is a string.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the sequence. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
        settings: PublicSequenceSettingsRequestSchema,
        steps: v.pipe(
          v.array(PublicSequenceStepRequestSchema),
          v.description(
            'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicSequenceResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      v.object({
        sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        overrideActiveEnrollment: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance: t.procedure
    .input(
      v.object({
        sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        timelineInterval: v.pipe(v.optional(v.string(), 'WEEK'), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicSequencePerformanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609SequenceId: t.procedure
    .input(
      v.object({
        sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicSequenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
