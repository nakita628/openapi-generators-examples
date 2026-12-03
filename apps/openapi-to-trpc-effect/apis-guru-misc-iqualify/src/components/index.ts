import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActivationResponseSchema = Schema.Struct({
  end: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  info: Schema.optionalKey(Schema.String),
  learnersCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'number of learners in the offering, excluding facilitators and coaches',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Struct({ rootContentId: Schema.optionalKey(Schema.String) })),
  name: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(Schema.String),
})

export type ActivationResponseSchema = Schema.Schema.Type<typeof ActivationResponseSchema>

export const ActivityAttemptOpenResponseFeedbackSchema = Schema.Struct({
  facilitatorEmail: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
})

export type ActivityAttemptOpenResponseFeedbackSchema = Schema.Schema.Type<
  typeof ActivityAttemptOpenResponseFeedbackSchema
>

export const ActivityAttemptOpenResponseFilesSchema = Schema.Struct({
  filename: Schema.optionalKey(Schema.String),
  mimetype: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ActivityAttemptOpenResponseFilesSchema = Schema.Schema.Type<
  typeof ActivityAttemptOpenResponseFilesSchema
>

export const ActivityAttemptOpenResponseSchema = Schema.Struct({
  activityId: Schema.optionalKey(Schema.String),
  activityType: Schema.optionalKey(Schema.String),
  feedback: Schema.optionalKey(ActivityAttemptOpenResponseFeedbackSchema),
  learnerEmail: Schema.optionalKey(Schema.String),
  offeringId: Schema.optionalKey(Schema.String),
  responseText: Schema.optionalKey(Schema.String),
  uploadedFiles: Schema.optionalKey(ActivityAttemptOpenResponseFilesSchema),
})

export type ActivityAttemptOpenResponseSchema = Schema.Schema.Type<
  typeof ActivityAttemptOpenResponseSchema
>

export const AssessmentSchema = Schema.Struct({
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
})

export type AssessmentSchema = Schema.Schema.Type<typeof AssessmentSchema>

export const AssessmentGroupRequiredSchema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type AssessmentGroupRequiredSchema = Schema.Schema.Type<typeof AssessmentGroupRequiredSchema>

export const AssessmentGroupResponseSchema = Schema.Struct({
  createdAt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type AssessmentGroupResponseSchema = Schema.Schema.Type<typeof AssessmentGroupResponseSchema>

export const DocumentSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  filename: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mimetype: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type DocumentSchema = Schema.Schema.Type<typeof DocumentSchema>

export const ThemeResponseSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.String),
  numberOfQuestions: Schema.optionalKey(Schema.String),
})

export type ThemeResponseSchema = Schema.Schema.Type<typeof ThemeResponseSchema>

export const UserMetadataSchema = Schema.StructWithRest(
  Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))))

export type UserMetadataSchema = Schema.Schema.Type<typeof UserMetadataSchema>

export const UserProfileRequestSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
})

export type UserProfileRequestSchema = Schema.Schema.Type<typeof UserProfileRequestSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    firstName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    lastName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    metadata: Schema.optionalKey(UserMetadataSchema),
    personId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    profile: Schema.optionalKey(UserProfileRequestSchema),
    sendInvite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['email', 'firstName', 'lastName', 'metadata', 'personId', 'profile', 'sendInvite'].includes(
        key,
      ),
    ),
  ),
)

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const AssessmentPendingSubmissionSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  dueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.String),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.optionalKey(Schema.String),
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
  maxAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offeringId: Schema.optionalKey(Schema.String),
  offeringName: Schema.optionalKey(Schema.String),
  openDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: Schema.optionalKey(Schema.String),
  points: Schema.optionalKey(Schema.String),
  themes: Schema.optionalKey(Schema.Array(ThemeResponseSchema)),
  title: Schema.optionalKey(Schema.String),
  totalQuestions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalThemes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.String),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
})

export type AssessmentPendingSubmissionSchema = Schema.Schema.Type<
  typeof AssessmentPendingSubmissionSchema
>

export const AssessmentResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  dueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.String),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.optionalKey(Schema.String),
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
  maxAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  openDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: Schema.optionalKey(Schema.String),
  points: Schema.optionalKey(Schema.String),
  themes: Schema.optionalKey(Schema.Array(ThemeResponseSchema)),
  title: Schema.optionalKey(Schema.String),
  totalQuestions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalThemes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.String),
})

export type AssessmentResponseSchema = Schema.Schema.Type<typeof AssessmentResponseSchema>

export const AssignmentMarkResponseSchema = Schema.Struct({
  assessmentId: Schema.optionalKey(Schema.String),
  assessmentItemDetails: Schema.optionalKey(Schema.String),
  assessmentItemName: Schema.optionalKey(Schema.String),
  courseName: Schema.optionalKey(Schema.String),
  learnerEmail: Schema.optionalKey(Schema.String),
  learnerFirstName: Schema.optionalKey(Schema.String),
  learnerLastName: Schema.optionalKey(Schema.String),
  learnerPersonId: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  markFeedback: Schema.optionalKey(Schema.String),
  markedBy: Schema.optionalKey(Schema.String),
  markedByEvaluator: Schema.optionalKey(Schema.Boolean),
  markedByFacilitator: Schema.optionalKey(Schema.Boolean),
  markedByMarker: Schema.optionalKey(Schema.Boolean),
  markedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  submissionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AssignmentMarkResponseSchema = Schema.Schema.Type<typeof AssignmentMarkResponseSchema>

export const MarkFeedbackSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  feedback: Schema.optionalKey(Schema.String),
  feedbackBy: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  markerId: Schema.optionalKey(Schema.String),
})

export type MarkFeedbackSchema = Schema.Schema.Type<typeof MarkFeedbackSchema>

export const MarkSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  feedback: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  markFeedback: Schema.optionalKey(Schema.Array(MarkFeedbackSchema)),
  markedBy: Schema.optionalKey(Schema.String),
  markerId: Schema.optionalKey(Schema.String),
})

export type MarkSchema = Schema.Schema.Type<typeof MarkSchema>

export const AssignmentsSchema = Schema.Struct({
  files: Schema.optionalKey(Schema.Array(DocumentSchema)),
  marks: Schema.optionalKey(Schema.Array(MarkSchema)),
  status: Schema.optionalKey(Schema.String),
  submittedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AssignmentsSchema = Schema.Schema.Type<typeof AssignmentsSchema>

export const AwardedResponseSchema = Schema.Struct({
  awarded: Schema.optionalKey(Schema.Boolean),
  badgeId: Schema.optionalKey(Schema.String),
  badgeUrl: Schema.optionalKey(Schema.String),
})

export type AwardedResponseSchema = Schema.Schema.Type<typeof AwardedResponseSchema>

export const BadgeExpirySchema = Schema.Struct({
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expires: Schema.optionalKey(Schema.Boolean),
  expiryType: Schema.optionalKey(Schema.Literals(['date', 'timeframe'])),
  timeframeAmount: Schema.optionalKey(Schema.Number),
  timeframeUnit: Schema.optionalKey(Schema.Literals(['days', 'months', 'years'])),
})

export type BadgeExpirySchema = Schema.Schema.Type<typeof BadgeExpirySchema>

export const CriteriaSchema = Schema.Struct({
  hasCompletedCourse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  hasPassedMandatoryAssessedQuizzes: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
})

export type CriteriaSchema = Schema.Schema.Type<typeof CriteriaSchema>

export const OpenBadgeClassSchema = Schema.Struct({
  criteria: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ narrative: Schema.optionalKey(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['narrative'].includes(key))),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(Schema.String),
  issuer: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type OpenBadgeClassSchema = Schema.Schema.Type<typeof OpenBadgeClassSchema>

export const BadgeSchema = Schema.Struct({
  badgeExpiry: Schema.optionalKey(BadgeExpirySchema),
  badgeUrl: Schema.optionalKey(Schema.String),
  criterias: Schema.optionalKey(CriteriaSchema),
  description: Schema.optionalKey(Schema.String),
  openBadge: Schema.optionalKey(OpenBadgeClassSchema),
  title: Schema.optionalKey(Schema.String),
})

export type BadgeSchema = Schema.Schema.Type<typeof BadgeSchema>

export const ChannelSchema = Schema.Struct({
  group: Schema.optionalKey(Schema.Struct({ autoAssign: Schema.optionalKey(Schema.Boolean) })),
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
})

export type ChannelSchema = Schema.Schema.Type<typeof ChannelSchema>

export const ChannelRequiredSchema = Schema.Struct({
  isBroadcastOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type ChannelRequiredSchema = Schema.Schema.Type<typeof ChannelRequiredSchema>

export const ChannelResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  isBroadcastOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type ChannelResponseSchema = Schema.Schema.Type<typeof ChannelResponseSchema>

export const ModeratorSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
})

export type ModeratorSchema = Schema.Schema.Type<typeof ModeratorSchema>

export const ModerationSchema = Schema.Struct({
  isMuted: Schema.optionalKey(Schema.Boolean),
  moderator: Schema.optionalKey(ModeratorSchema),
  reason: Schema.optionalKey(Schema.String),
})

export type ModerationSchema = Schema.Schema.Type<typeof ModerationSchema>

export const CommentSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isFacilitatorPost: Schema.optionalKey(Schema.Boolean),
  moderation: Schema.optionalKey(ModerationSchema),
  parentCommentId: Schema.optionalKey(Schema.String),
  postId: Schema.optionalKey(Schema.String),
})

export type CommentSchema = Schema.Schema.Type<typeof CommentSchema>

export const LearningOutcomesSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
})

export type LearningOutcomesSchema = Schema.Schema.Type<typeof LearningOutcomesSchema>

export const CourseMetaResponseSchema = Schema.Struct({
  coverImageUrl: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(Schema.String),
      learning_outcomes: Schema.optionalKey(Schema.Array(LearningOutcomesSchema)),
      level: Schema.optionalKey(Schema.String),
      rootContentId: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.Array(Schema.String)),
      topic: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  tasksEnabled: Schema.optionalKey(Schema.Boolean),
})

export type CourseMetaResponseSchema = Schema.Schema.Type<typeof CourseMetaResponseSchema>

export const CourseResponseSchema = Schema.Struct({
  coverImageUrl: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Struct({ learning_outcomes: Schema.optionalKey(Schema.Array(LearningOutcomesSchema)) }),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type CourseResponseSchema = Schema.Schema.Type<typeof CourseResponseSchema>

export const DocumentResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  mimetype: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type DocumentResponseSchema = Schema.Schema.Type<typeof DocumentResponseSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      details: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const InviteSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'if sendInvite in request is false' }),
  ),
})

export type InviteSchema = Schema.Schema.Type<typeof InviteSchema>

export const LearnerOfferingDatesSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type LearnerOfferingDatesSchema = Schema.Schema.Type<typeof LearnerOfferingDatesSchema>

export const LearnerProgressResponseSchema = Schema.Struct({
  completion: Schema.optionalKey(Schema.String),
  courseId: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastLoggedInAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastName: Schema.optionalKey(Schema.String),
  personId: Schema.optionalKey(Schema.String),
})

export type LearnerProgressResponseSchema = Schema.Schema.Type<typeof LearnerProgressResponseSchema>

export const OfferingProgressRowSchema = Schema.Struct({
  completion: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
})

export type OfferingProgressRowSchema = Schema.Schema.Type<typeof OfferingProgressRowSchema>

export const LearnerResponseSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  offerings: Schema.optionalKey(Schema.Array(OfferingProgressRowSchema)),
  personId: Schema.optionalKey(Schema.String),
})

export type LearnerResponseSchema = Schema.Schema.Type<typeof LearnerResponseSchema>

export const OfferingSchema = Schema.Struct({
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
        Object.keys(input).every((key) => ['category', 'level', 'tags', 'topic'].includes(key)),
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
})

export type OfferingSchema = Schema.Schema.Type<typeof OfferingSchema>

export const OfferingActivitiesResponseSchema = Schema.Struct({
  activityId: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.Number.annotate({ description: 'expected minutes to complete' })),
  title: Schema.optionalKey(Schema.String),
})

export type OfferingActivitiesResponseSchema = Schema.Schema.Type<
  typeof OfferingActivitiesResponseSchema
>

export const OfferingMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.String),
    level: Schema.optionalKey(Schema.String),
    rootContentId: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.String)),
    topic: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['category', 'level', 'rootContentId', 'tags', 'topic'].includes(key),
    ),
  ),
)

export type OfferingMetadataSchema = Schema.Schema.Type<typeof OfferingMetadataSchema>

export const OfferingMetadataResponseSchema = Schema.Struct({
  contentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  coverImageUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  currency: Schema.optionalKey(Schema.String),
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
  enrollmentLimit: Schema.optionalKey(Schema.Number),
  hasEarlyCloseOff: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  identifier: Schema.optionalKey(Schema.String),
  isReadonly: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(OfferingMetadataSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  overview: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'content can contain html' }),
  ),
  price: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tasksEnabled: Schema.optionalKey(Schema.Boolean),
  trailerVideoUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  useRelativeDates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type OfferingMetadataResponseSchema = Schema.Schema.Type<
  typeof OfferingMetadataResponseSchema
>

export const OfferingRequiredSchema = Schema.Struct({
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
  createDefaultChannels: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
        Object.keys(input).every((key) => ['category', 'level', 'tags', 'topic'].includes(key)),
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
  rootContentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
    }),
  ),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  trailerVideoUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  useRelativeDates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type OfferingRequiredSchema = Schema.Schema.Type<typeof OfferingRequiredSchema>

export const OfferingResponseSchema = Schema.Struct({
  contentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  coverImageUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  currency: Schema.optionalKey(Schema.String),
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
  enrollmentLimit: Schema.optionalKey(Schema.Number),
  hasEarlyCloseOff: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  identifier: Schema.optionalKey(Schema.String),
  isReadonly: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  price: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tasksEnabled: Schema.optionalKey(Schema.Boolean),
  trailerVideoUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type OfferingResponseSchema = Schema.Schema.Type<typeof OfferingResponseSchema>

export const OfferingUserSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    isFacilitator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    isMarker: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    isReadonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    lastName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    metadata: Schema.optionalKey(UserMetadataSchema),
    personId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    profile: Schema.optionalKey(UserProfileRequestSchema),
    sendInvite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    sendNotificationEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'email',
        'firstName',
        'isFacilitator',
        'isMarker',
        'isReadonly',
        'lastName',
        'metadata',
        'personId',
        'profile',
        'sendInvite',
        'sendNotificationEmail',
      ].includes(key),
    ),
  ),
)

export type OfferingUserSchema = Schema.Schema.Type<typeof OfferingUserSchema>

export const OfferingUserAddResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  invite: Schema.optionalKey(InviteSchema),
  isFacilitator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isMarker: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isReadonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  metadata: Schema.optionalKey(UserMetadataSchema),
  personId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  profile: Schema.optionalKey(UserProfileRequestSchema),
  sendInvite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  sendNotificationEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type OfferingUserAddResponseSchema = Schema.Schema.Type<typeof OfferingUserAddResponseSchema>

export const UserProfileSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
})

export type UserProfileSchema = Schema.Schema.Type<typeof UserProfileSchema>

export const OfferingUserResponseSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  evaluatedBy: Schema.optionalKey(Schema.Array(Schema.String)),
  evaluates: Schema.optionalKey(Schema.Array(Schema.String)),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  isFacilitator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isMarker: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  isReadonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  markedBy: Schema.optionalKey(Schema.Array(Schema.String)),
  marks: Schema.optionalKey(Schema.Array(Schema.String)),
  personId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  profile: Schema.optionalKey(UserProfileSchema),
})

export type OfferingUserResponseSchema = Schema.Schema.Type<typeof OfferingUserResponseSchema>

export const OrgRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.String,
})

export type OrgRequestSchema = Schema.Schema.Type<typeof OrgRequestSchema>

export const OrgResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type OrgResponseSchema = Schema.Schema.Type<typeof OrgResponseSchema>

export const PortfolioActivationsSchema = Schema.Struct({
  contentId: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  info: Schema.optionalKey(Schema.String),
  learnersCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'number of learners in the offering, excluding facilitators and coaches',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Struct({ rootContentId: Schema.optionalKey(Schema.String) })),
  name: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type PortfolioActivationsSchema = Schema.Schema.Type<typeof PortfolioActivationsSchema>

export const PortfolioLicenseResponseSchema = Schema.Struct({
  licenses: Schema.optionalKey(Schema.Array(Schema.String)),
  owner: Schema.optionalKey(Schema.String),
})

export type PortfolioLicenseResponseSchema = Schema.Schema.Type<
  typeof PortfolioLicenseResponseSchema
>

export const PortfolioMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.String),
    level: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.String)),
    topic: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['category', 'level', 'tags', 'topic'].includes(key)),
  ),
)

export type PortfolioMetadataSchema = Schema.Schema.Type<typeof PortfolioMetadataSchema>

export const PulseMCQOptionSchema = Schema.Struct({
  option: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Boolean),
})

export type PulseMCQOptionSchema = Schema.Schema.Type<typeof PulseMCQOptionSchema>

export const PulseSpatialOptionSchema = Schema.Struct({
  option: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type PulseSpatialOptionSchema = Schema.Schema.Type<typeof PulseSpatialOptionSchema>

export const PulseAnswerSchema = Schema.Struct({
  multiChoiceAnswer: Schema.optionalKey(Schema.Array(PulseMCQOptionSchema)),
  spatialAnswer: Schema.optionalKey(Schema.Array(PulseSpatialOptionSchema)),
  textAnswer: Schema.optionalKey(Schema.String),
})

export type PulseAnswerSchema = Schema.Schema.Type<typeof PulseAnswerSchema>

export const PulseResponseSchema = Schema.Struct({
  learnerFirstName: Schema.optionalKey(Schema.String),
  learnerId: Schema.optionalKey(Schema.String),
  learnerLastName: Schema.optionalKey(Schema.String),
  pulseBaseId: Schema.optionalKey(Schema.String),
  pulseInstanceId: Schema.optionalKey(Schema.String),
  pulseQuestion: Schema.optionalKey(Schema.String),
  pulseRunDurationMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pulseRunStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pulseType: Schema.optionalKey(Schema.String),
  response: Schema.optionalKey(PulseAnswerSchema),
  responseTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type PulseResponseSchema = Schema.Schema.Type<typeof PulseResponseSchema>

export const QuizMarkResponseSchema = Schema.Struct({
  attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lastAttemptAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  learnerEmail: Schema.optionalKey(Schema.String),
  learnerFullname: Schema.optionalKey(Schema.String),
  learnerPersonId: Schema.optionalKey(Schema.String),
  mark: Schema.optionalKey(Schema.String),
  quizId: Schema.optionalKey(Schema.String),
  quizTitle: Schema.optionalKey(Schema.String),
})

export type QuizMarkResponseSchema = Schema.Schema.Type<typeof QuizMarkResponseSchema>

export const RevokedResponseSchema = Schema.Struct({
  badgeId: Schema.optionalKey(Schema.String),
  badgeUrl: Schema.optionalKey(Schema.String),
  revocationReason: Schema.optionalKey(Schema.String),
  revoked: Schema.optionalKey(Schema.Boolean),
})

export type RevokedResponseSchema = Schema.Schema.Type<typeof RevokedResponseSchema>

export const SocialNotesResponseSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  pageId: Schema.optionalKey(Schema.String),
  personId: Schema.optionalKey(Schema.String),
  'social-note-content': Schema.optionalKey(Schema.String),
  'social-note-paragraphId': Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})

export type SocialNotesResponseSchema = Schema.Schema.Type<typeof SocialNotesResponseSchema>

export const SubmissionMarkResponseSchema = Schema.Struct({
  assessmentId: Schema.optionalKey(Schema.String),
  assessmentItemDetails: Schema.optionalKey(Schema.String),
  assessmentItemName: Schema.optionalKey(Schema.String),
  courseName: Schema.optionalKey(Schema.String),
  files: Schema.optionalKey(Schema.Array(DocumentSchema)),
  html: Schema.optionalKey(Schema.String),
  learnerEmail: Schema.optionalKey(Schema.String),
  learnerFirstName: Schema.optionalKey(Schema.String),
  learnerLastName: Schema.optionalKey(Schema.String),
  learnerPersonId: Schema.optionalKey(Schema.String),
  marks: Schema.optionalKey(Schema.Array(MarkSchema)),
  status: Schema.optionalKey(Schema.String),
  submissionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type SubmissionMarkResponseSchema = Schema.Schema.Type<typeof SubmissionMarkResponseSchema>

export const SuspendedRequestSchema = Schema.Struct({
  suspended: Schema.optionalKey(Schema.Boolean),
})

export type SuspendedRequestSchema = Schema.Schema.Type<typeof SuspendedRequestSchema>

export const TransferRequestSchema = Schema.Struct({
  fromOfferingId: Schema.optionalKey(Schema.String),
  sendInvite: Schema.optionalKey(Schema.Boolean),
  toOfferingId: Schema.optionalKey(Schema.String),
})

export type TransferRequestSchema = Schema.Schema.Type<typeof TransferRequestSchema>

export const UnitReactionsFeedbackSchema = Schema.Struct({
  'thumbs-down': Schema.optionalKey(Schema.Number),
  'thumbs-up': Schema.optionalKey(Schema.Number),
})

export type UnitReactionsFeedbackSchema = Schema.Schema.Type<typeof UnitReactionsFeedbackSchema>

export const UnitReactionsAnalyticsResponseSchema = Schema.Struct({
  feedback: Schema.optionalKey(UnitReactionsFeedbackSchema),
  pageId: Schema.optionalKey(Schema.Boolean),
})

export type UnitReactionsAnalyticsResponseSchema = Schema.Schema.Type<
  typeof UnitReactionsAnalyticsResponseSchema
>

export const UserBadgeSchema = Schema.Struct({
  awardedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  badgeExpiry: Schema.optionalKey(
    Schema.Struct({
      expirationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      expires: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  badgeUrl: Schema.optionalKey(Schema.String),
  criterias: Schema.optionalKey(CriteriaSchema),
  description: Schema.optionalKey(Schema.String),
  offeringId: Schema.optionalKey(Schema.String),
  openBadge: Schema.optionalKey(OpenBadgeClassSchema),
  title: Schema.optionalKey(Schema.String),
})

export type UserBadgeSchema = Schema.Schema.Type<typeof UserBadgeSchema>

export const UserPermissionSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  isBuilder: Schema.optionalKey(Schema.Boolean),
  isReviewer: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
})

export type UserPermissionSchema = Schema.Schema.Type<typeof UserPermissionSchema>

export const UserResponseSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  firstAccessAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  invite: Schema.optionalKey(InviteSchema),
  lastAccessAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  metadata: Schema.optionalKey(UserMetadataSchema),
  personId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  profile: Schema.optionalKey(UserProfileSchema),
})

export type UserResponseSchema = Schema.Schema.Type<typeof UserResponseSchema>

export const HttpPostSchema = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(DocumentResponseSchema)),
  content: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isFacilitatorPost: Schema.optionalKey(Schema.Boolean),
  moderation: Schema.optionalKey(ModerationSchema),
  title: Schema.optionalKey(Schema.String),
})

export type HttpPostSchema = Schema.Schema.Type<typeof HttpPostSchema>
