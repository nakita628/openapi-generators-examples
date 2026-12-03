import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActivityAttemptOpenResponseSchema,
  AssessmentGroupResponseSchema,
  AssessmentPendingSubmissionSchema,
  AssessmentResponseSchema,
  AssignmentMarkResponseSchema,
  AssignmentsSchema,
  AwardedResponseSchema,
  BadgeExpirySchema,
  BadgeSchema,
  ChannelResponseSchema,
  CommentSchema,
  HttpPostSchema,
  LearnerProgressResponseSchema,
  OfferingActivitiesResponseSchema,
  OfferingMetadataResponseSchema,
  OfferingRequiredSchema,
  OfferingUserAddResponseSchema,
  OfferingUserResponseSchema,
  OfferingUserSchema,
  PortfolioActivationsSchema,
  PulseResponseSchema,
  QuizMarkResponseSchema,
  SocialNotesResponseSchema,
  SubmissionMarkResponseSchema,
  UnitReactionsAnalyticsResponseSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const offeringsRouter = t.router({
  getOfferings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferings: t.procedure
    .input(Schema.toStandardSchemaV1(OfferingRequiredSchema))
    .output(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsFuture: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsInfoTextPattern: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ textPattern: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioActivationsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsPast: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          $orderby: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioActivationsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          badge: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                badgeExpiry: Schema.optionalKey(BadgeExpirySchema),
                description: Schema.optionalKey(Schema.String),
                requiresApproval: Schema.optionalKey(Schema.Boolean),
                title: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['badgeExpiry', 'description', 'requiresApproval', 'title'].includes(key),
                ),
              ),
            ),
          ),
          contentId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'The identifier for a specific version of a course' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          earlyCloseOffDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          hasEarlyCloseOff: Schema.optionalKey(Schema.Boolean),
          identifier: Schema.optionalKey(Schema.String),
          isReadonly: Schema.optionalKey(Schema.Boolean),
          metadata: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                category: Schema.optionalKey(Schema.String),
                level: Schema.optionalKey(Schema.String),
                tags: Schema.optionalKey(Schema.Array(Schema.String)),
                topic: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['category', 'level', 'tags', 'topic'].includes(key),
                ),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          overview: Schema.optionalKey(Schema.String),
          rootContentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
            }),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          trailerVideoUrl: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          useRelativeDates: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdActivitiesOpenresponse: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingActivitiesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsActivitiesResponses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ActivityAttemptOpenResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HttpPostSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsLearnersProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(LearnerProgressResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentMarkResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksQuizzes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(QuizMarkResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          pulseType: Schema.optionalKey(
            Schema.Literals([
              'submit_text',
              'MCQ',
              'spatial_triangular',
              'spatial_planar',
              'spatial_linear',
            ]),
          ),
          responseTime: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Array(Schema.String),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PulseResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesPulseIdResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, pulseId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PulseResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSocialNotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SocialNotesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentMarkResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, assessmentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubmissionMarkResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          assessmentId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubmissionMarkResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsUnitReactions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UnitReactionsAnalyticsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAssessments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssessmentResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          assessmentId: Schema.String,
          content: Schema.optionalKey(Schema.String),
          dueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          markNumber: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          markType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          openDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssessmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          assessmentId: Schema.String,
          documentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          assessmentId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          dueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdBadges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          isBroadcastOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          channelId: Schema.String,
          group: Schema.optionalKey(
            Schema.Struct({ autoAssign: Schema.optionalKey(Schema.Boolean) }),
          ),
          groupDiscussion: Schema.optionalKey(Schema.Boolean),
          isBroadcastOnly: Schema.optionalKey(Schema.Boolean),
          privateSupport: Schema.optionalKey(Schema.Boolean),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          channelId: Schema.String,
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          channelId: Schema.String,
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssessmentGroupResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssessmentGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdLearnersPendingSubmission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, days: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssessmentPendingSubmissionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, category: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, level: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, topic: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          facilitators: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          learners: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          markers: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingUserResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, body: Schema.Array(OfferingUserSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingUserAddResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          markerEmail: Schema.String,
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          markerEmail: Schema.String,
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          assessmentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersUserEmailBadgesAward: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AwardedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
