import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicSequenceLiteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609Enrollments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          contactId: Schema.String.annotate({
            description:
              'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
            jsonSchemaExamples: [null],
          }),
          senderAliasAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An optional alias email address that can be used as the sender's address. It is a string.",
              jsonSchemaExamples: [null],
            }),
          ),
          senderEmail: Schema.String.annotate({
            description:
              'The email address of the sender responsible for the sequence enrollment. It is a string.',
            jsonSchemaExamples: [null],
          }),
          sequenceId: Schema.String.annotate({
            description:
              'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSequenceEnrollmentLiteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609EnrollmentsContactContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contactId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSequenceEnrollmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609ServiceaccountsEnrollments: t.procedure
    .input(Schema.toStandardSchemaV1(PublicSequenceEnrollmentRequestSchema))
    .output(Schema.toStandardSchemaV1(PublicSequenceEnrollmentLiteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicSequenceLiteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationSequences202609ServiceaccountsSequences: t.procedure
    .input(Schema.toStandardSchemaV1(PublicSequenceRequestSchema))
    .output(Schema.toStandardSchemaV1(PublicCreateSequenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSequenceResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          dependencies: Schema.Array(PublicSequenceStepDependencyRequestSchema).annotate({
            description:
              'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
            jsonSchemaExamples: [null],
          }),
          dynamic: Schema.Boolean.annotate({
            description: 'A boolean indicating whether the sequence is dynamic.',
            jsonSchemaExamples: [null],
          }),
          engagementTriggers: Schema.optionalKey(PublicSequenceEngagementTriggersRequestSchema),
          folderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the folder where the sequence is stored. It is a string.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the sequence. It is a string.',
            jsonSchemaExamples: [null],
          }),
          settings: PublicSequenceSettingsRequestSchema,
          steps: Schema.Array(PublicSequenceStepRequestSchema).annotate({
            description:
              'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSequenceResponseV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          overrideActiveEnrollment: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          timelineInterval: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('WEEK')),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSequencePerformanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationSequences202609SequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSequenceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
