import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        userId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPublicSequenceLiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609Enrollments: t.procedure
    .input(
      z.object({
        userId: z.string().meta({ examples: [null] }),
        contactId: z
          .string()
          .meta({
            description:
              'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
            examples: [null],
          }),
        senderAliasAddress: z
          .string()
          .meta({
            description:
              "An optional alias email address that can be used as the sender's address. It is a string.",
            examples: [null],
          })
          .exactOptional(),
        senderEmail: z
          .string()
          .meta({
            description:
              'The email address of the sender responsible for the sequence enrollment. It is a string.',
            examples: [null],
          }),
        sequenceId: z
          .string()
          .meta({
            description:
              'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
            examples: [null],
          }),
      }),
    )
    .output(PublicSequenceEnrollmentLiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609EnrollmentsContactContactId: t.procedure
    .input(z.object({ contactId: z.string().meta({ examples: [null] }) }))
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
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
    .input(z.object({ sequenceId: z.string().meta({ examples: [null] }) }))
    .output(PublicSequenceResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      z.object({
        sequenceId: z.string().meta({ examples: [null] }),
        dependencies: z
          .array(PublicSequenceStepDependencyRequestSchema)
          .meta({
            description:
              'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
            examples: [null],
          }),
        dynamic: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the sequence is dynamic.',
            examples: [null],
          }),
        engagementTriggers: PublicSequenceEngagementTriggersRequestSchema.exactOptional(),
        folderId: z
          .string()
          .meta({
            description:
              'The identifier of the folder where the sequence is stored. It is a string.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the sequence. It is a string.', examples: [null] }),
        settings: PublicSequenceSettingsRequestSchema,
        steps: z
          .array(PublicSequenceStepRequestSchema)
          .meta({
            description:
              'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
            examples: [null],
          }),
      }),
    )
    .output(PublicSequenceResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      z.object({
        sequenceId: z.string().meta({ examples: [null] }),
        overrideActiveEnrollment: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance: t.procedure
    .input(
      z.object({
        sequenceId: z.string().meta({ examples: [null] }),
        timelineInterval: z
          .string()
          .default('WEEK')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicSequencePerformanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609SequenceId: t.procedure
    .input(
      z.object({
        sequenceId: z.string().meta({ examples: [null] }),
        userId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicSequenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
