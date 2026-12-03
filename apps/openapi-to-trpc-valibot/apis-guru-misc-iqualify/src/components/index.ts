import * as v from 'valibot'

export const ActivationResponseSchema = v.partial(
  v.object({
    end: v.string(),
    id: v.string(),
    info: v.string(),
    learnersCount: v.pipe(
      v.string(),
      v.description('number of learners in the offering, excluding facilitators and coaches'),
    ),
    metadata: v.partial(v.object({ rootContentId: v.string() })),
    name: v.string(),
    start: v.string(),
  }),
)

export type ActivationResponseSchema = v.InferOutput<typeof ActivationResponseSchema>

export const ActivityAttemptOpenResponseFeedbackSchema = v.partial(
  v.object({ facilitatorEmail: v.string(), text: v.string() }),
)

export type ActivityAttemptOpenResponseFeedbackSchema = v.InferOutput<
  typeof ActivityAttemptOpenResponseFeedbackSchema
>

export const ActivityAttemptOpenResponseFilesSchema = v.partial(
  v.object({ filename: v.string(), mimetype: v.string(), size: v.string(), url: v.string() }),
)

export type ActivityAttemptOpenResponseFilesSchema = v.InferOutput<
  typeof ActivityAttemptOpenResponseFilesSchema
>

export const ActivityAttemptOpenResponseSchema = v.partial(
  v.object({
    activityId: v.string(),
    activityType: v.string(),
    feedback: ActivityAttemptOpenResponseFeedbackSchema,
    learnerEmail: v.string(),
    offeringId: v.string(),
    responseText: v.string(),
    uploadedFiles: ActivityAttemptOpenResponseFilesSchema,
  }),
)

export type ActivityAttemptOpenResponseSchema = v.InferOutput<
  typeof ActivityAttemptOpenResponseSchema
>

export const AssessmentSchema = v.partial(
  v.object({
    content: v.string(),
    dueDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    markNumber: v.pipe(v.string(), v.minCodePoints(1)),
    markType: v.pipe(v.string(), v.minCodePoints(1)),
    openDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AssessmentSchema = v.InferOutput<typeof AssessmentSchema>

export const AssessmentGroupRequiredSchema = v.object({
  title: v.pipe(v.string(), v.minCodePoints(1)),
})

export type AssessmentGroupRequiredSchema = v.InferOutput<typeof AssessmentGroupRequiredSchema>

export const AssessmentGroupResponseSchema = v.partial(
  v.object({
    createdAt: v.string(),
    id: v.string(),
    title: v.pipe(v.string(), v.minCodePoints(1)),
  }),
)

export type AssessmentGroupResponseSchema = v.InferOutput<typeof AssessmentGroupResponseSchema>

export const DocumentSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    filename: v.string(),
    id: v.string(),
    mimetype: v.string(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.string(),
  }),
)

export type DocumentSchema = v.InferOutput<typeof DocumentSchema>

export const ThemeResponseSchema = v.partial(
  v.object({ filter: v.string(), numberOfQuestions: v.string() }),
)

export type ThemeResponseSchema = v.InferOutput<typeof ThemeResponseSchema>

export const UserMetadataSchema = v.partial(v.strictObject({ tags: v.array(v.string()) }))

export type UserMetadataSchema = v.InferOutput<typeof UserMetadataSchema>

export const UserProfileRequestSchema = v.partial(v.object({ displayName: v.string() }))

export type UserProfileRequestSchema = v.InferOutput<typeof UserProfileRequestSchema>

export const UserSchema = v.strictObject({
  email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1))),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  metadata: v.optional(UserMetadataSchema),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileRequestSchema),
  sendInvite: v.optional(v.boolean(), true),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const AssessmentPendingSubmissionSchema = v.object({
  content: v.optional(v.string()),
  documents: v.optional(v.array(DocumentSchema)),
  dueDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  filename: v.optional(v.string()),
  hidden: v.optional(v.boolean(), false),
  id: v.optional(v.string()),
  markNumber: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  markType: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  maxAttempts: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  offeringId: v.optional(v.string()),
  offeringName: v.optional(v.string()),
  openDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: v.optional(v.string()),
  points: v.optional(v.string()),
  themes: v.optional(v.array(ThemeResponseSchema)),
  title: v.optional(v.string()),
  totalQuestions: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalThemes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  type: v.optional(v.string()),
  users: v.optional(v.array(UserSchema)),
})

export type AssessmentPendingSubmissionSchema = v.InferOutput<
  typeof AssessmentPendingSubmissionSchema
>

export const AssessmentResponseSchema = v.object({
  content: v.optional(v.string()),
  documents: v.optional(v.array(DocumentSchema)),
  dueDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  durationMinutes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  filename: v.optional(v.string()),
  hidden: v.optional(v.boolean(), false),
  id: v.optional(v.string()),
  markNumber: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  markType: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  maxAttempts: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  openDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pid: v.optional(v.string()),
  points: v.optional(v.string()),
  themes: v.optional(v.array(ThemeResponseSchema)),
  title: v.optional(v.string()),
  totalQuestions: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalThemes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  type: v.optional(v.string()),
})

export type AssessmentResponseSchema = v.InferOutput<typeof AssessmentResponseSchema>

export const AssignmentMarkResponseSchema = v.partial(
  v.object({
    assessmentId: v.string(),
    assessmentItemDetails: v.string(),
    assessmentItemName: v.string(),
    courseName: v.string(),
    learnerEmail: v.string(),
    learnerFirstName: v.string(),
    learnerLastName: v.string(),
    learnerPersonId: v.string(),
    mark: v.string(),
    markFeedback: v.string(),
    markedBy: v.string(),
    markedByEvaluator: v.boolean(),
    markedByFacilitator: v.boolean(),
    markedByMarker: v.boolean(),
    markedDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    submissionDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AssignmentMarkResponseSchema = v.InferOutput<typeof AssignmentMarkResponseSchema>

export const MarkFeedbackSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    feedback: v.string(),
    feedbackBy: v.string(),
    id: v.string(),
    mark: v.string(),
    markerId: v.string(),
  }),
)

export type MarkFeedbackSchema = v.InferOutput<typeof MarkFeedbackSchema>

export const MarkSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    feedback: v.string(),
    id: v.string(),
    mark: v.string(),
    markFeedback: v.array(MarkFeedbackSchema),
    markedBy: v.string(),
    markerId: v.string(),
  }),
)

export type MarkSchema = v.InferOutput<typeof MarkSchema>

export const AssignmentsSchema = v.partial(
  v.object({
    files: v.array(DocumentSchema),
    marks: v.array(MarkSchema),
    status: v.string(),
    submittedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AssignmentsSchema = v.InferOutput<typeof AssignmentsSchema>

export const AwardedResponseSchema = v.partial(
  v.object({ awarded: v.boolean(), badgeId: v.string(), badgeUrl: v.string() }),
)

export type AwardedResponseSchema = v.InferOutput<typeof AwardedResponseSchema>

export const BadgeExpirySchema = v.partial(
  v.object({
    expirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires: v.boolean(),
    expiryType: v.picklist(['date', 'timeframe']),
    timeframeAmount: v.number(),
    timeframeUnit: v.picklist(['days', 'months', 'years']),
  }),
)

export type BadgeExpirySchema = v.InferOutput<typeof BadgeExpirySchema>

export const CriteriaSchema = v.object({
  hasCompletedCourse: v.optional(v.boolean(), true),
  hasPassedMandatoryAssessedQuizzes: v.optional(v.boolean(), true),
})

export type CriteriaSchema = v.InferOutput<typeof CriteriaSchema>

export const OpenBadgeClassSchema = v.partial(
  v.object({
    criteria: v.partial(v.strictObject({ narrative: v.string() })),
    description: v.string(),
    id: v.string(),
    image: v.string(),
    issuer: v.string(),
    name: v.string(),
    type: v.string(),
  }),
)

export type OpenBadgeClassSchema = v.InferOutput<typeof OpenBadgeClassSchema>

export const BadgeSchema = v.partial(
  v.object({
    badgeExpiry: BadgeExpirySchema,
    badgeUrl: v.string(),
    criterias: CriteriaSchema,
    description: v.string(),
    openBadge: OpenBadgeClassSchema,
    title: v.string(),
  }),
)

export type BadgeSchema = v.InferOutput<typeof BadgeSchema>

export const ChannelSchema = v.partial(
  v.object({
    group: v.partial(v.object({ autoAssign: v.boolean() })),
    groupDiscussion: v.boolean(),
    isBroadcastOnly: v.boolean(),
    privateSupport: v.boolean(),
    title: v.pipe(v.string(), v.minCodePoints(1)),
  }),
)

export type ChannelSchema = v.InferOutput<typeof ChannelSchema>

export const ChannelRequiredSchema = v.object({
  isBroadcastOnly: v.optional(v.boolean(), false),
  title: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ChannelRequiredSchema = v.InferOutput<typeof ChannelRequiredSchema>

export const ChannelResponseSchema = v.object({
  id: v.optional(v.string()),
  isBroadcastOnly: v.optional(v.boolean(), false),
  title: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
})

export type ChannelResponseSchema = v.InferOutput<typeof ChannelResponseSchema>

export const ModeratorSchema = v.partial(
  v.object({ avatarUrl: v.string(), firstName: v.string(), id: v.string(), lastName: v.string() }),
)

export type ModeratorSchema = v.InferOutput<typeof ModeratorSchema>

export const ModerationSchema = v.partial(
  v.object({ isMuted: v.boolean(), moderator: ModeratorSchema, reason: v.string() }),
)

export type ModerationSchema = v.InferOutput<typeof ModerationSchema>

export const CommentSchema = v.partial(
  v.object({
    content: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    email: v.string(),
    id: v.string(),
    isFacilitatorPost: v.boolean(),
    moderation: ModerationSchema,
    parentCommentId: v.string(),
    postId: v.string(),
  }),
)

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const LearningOutcomesSchema = v.partial(
  v.object({ description: v.string(), id: v.string() }),
)

export type LearningOutcomesSchema = v.InferOutput<typeof LearningOutcomesSchema>

export const CourseMetaResponseSchema = v.partial(
  v.object({
    coverImageUrl: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    metadata: v.partial(
      v.object({
        category: v.string(),
        learning_outcomes: v.array(LearningOutcomesSchema),
        level: v.string(),
        rootContentId: v.string(),
        tags: v.array(v.string()),
        topic: v.string(),
      }),
    ),
    name: v.string(),
    tasksEnabled: v.boolean(),
  }),
)

export type CourseMetaResponseSchema = v.InferOutput<typeof CourseMetaResponseSchema>

export const CourseResponseSchema = v.partial(
  v.object({
    coverImageUrl: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    metadata: v.partial(v.object({ learning_outcomes: v.array(LearningOutcomesSchema) })),
    name: v.string(),
  }),
)

export type CourseResponseSchema = v.InferOutput<typeof CourseResponseSchema>

export const DocumentResponseSchema = v.partial(
  v.object({
    id: v.string(),
    mimetype: v.string(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.string(),
  }),
)

export type DocumentResponseSchema = v.InferOutput<typeof DocumentResponseSchema>

export const ErrorSchema = v.partial(
  v.object({ error: v.partial(v.object({ details: v.string(), name: v.string() })) }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const InviteSchema = v.partial(
  v.object({ url: v.pipe(v.string(), v.description('if sendInvite in request is false')) }),
)

export type InviteSchema = v.InferOutput<typeof InviteSchema>

export const LearnerOfferingDatesSchema = v.partial(
  v.object({
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type LearnerOfferingDatesSchema = v.InferOutput<typeof LearnerOfferingDatesSchema>

export const LearnerProgressResponseSchema = v.partial(
  v.object({
    completion: v.string(),
    courseId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastLoggedInAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastName: v.string(),
    personId: v.string(),
  }),
)

export type LearnerProgressResponseSchema = v.InferOutput<typeof LearnerProgressResponseSchema>

export const OfferingProgressRowSchema = v.partial(
  v.object({ completion: v.string(), id: v.string() }),
)

export type OfferingProgressRowSchema = v.InferOutput<typeof OfferingProgressRowSchema>

export const LearnerResponseSchema = v.partial(
  v.object({
    email: v.string(),
    firstName: v.string(),
    id: v.string(),
    lastName: v.string(),
    offerings: v.array(OfferingProgressRowSchema),
    personId: v.string(),
  }),
)

export type LearnerResponseSchema = v.InferOutput<typeof LearnerResponseSchema>

export const OfferingSchema = v.partial(
  v.object({
    badge: v.partial(
      v.strictObject({
        badgeExpiry: BadgeExpirySchema,
        description: v.string(),
        requiresApproval: v.boolean(),
        title: v.string(),
      }),
    ),
    contentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The identifier for a specific version of a course'),
    ),
    description: v.pipe(v.string(), v.minCodePoints(1)),
    earlyCloseOffDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hasEarlyCloseOff: v.boolean(),
    identifier: v.string(),
    isReadonly: v.boolean(),
    metadata: v.partial(
      v.strictObject({
        category: v.string(),
        level: v.string(),
        tags: v.array(v.string()),
        topic: v.string(),
      }),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    overview: v.string(),
    rootContentId: v.pipe(
      v.string(),
      v.description(
        'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
      ),
    ),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    trailerVideoUrl: v.pipe(v.string(), v.minCodePoints(1)),
    useRelativeDates: v.boolean(),
  }),
)

export type OfferingSchema = v.InferOutput<typeof OfferingSchema>

export const OfferingActivitiesResponseSchema = v.partial(
  v.object({
    activityId: v.string(),
    time: v.pipe(v.number(), v.description('expected minutes to complete')),
    title: v.string(),
  }),
)

export type OfferingActivitiesResponseSchema = v.InferOutput<
  typeof OfferingActivitiesResponseSchema
>

export const OfferingMetadataSchema = v.partial(
  v.strictObject({
    category: v.string(),
    level: v.string(),
    rootContentId: v.string(),
    tags: v.array(v.string()),
    topic: v.string(),
  }),
)

export type OfferingMetadataSchema = v.InferOutput<typeof OfferingMetadataSchema>

export const OfferingMetadataResponseSchema = v.object({
  contentId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  coverImageUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  currency: v.optional(v.string()),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  earlyCloseOffDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enrollmentLimit: v.optional(v.number()),
  hasEarlyCloseOff: v.optional(v.boolean()),
  id: v.optional(v.string()),
  identifier: v.optional(v.string()),
  isReadonly: v.optional(v.boolean()),
  metadata: v.optional(OfferingMetadataSchema),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  overview: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('content can contain html')),
  ),
  price: v.optional(v.number()),
  start: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tasksEnabled: v.optional(v.boolean()),
  trailerVideoUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  useRelativeDates: v.optional(v.boolean(), false),
})

export type OfferingMetadataResponseSchema = v.InferOutput<typeof OfferingMetadataResponseSchema>

export const OfferingRequiredSchema = v.object({
  badge: v.optional(
    v.partial(
      v.strictObject({
        badgeExpiry: BadgeExpirySchema,
        description: v.string(),
        requiresApproval: v.boolean(),
        title: v.string(),
      }),
    ),
  ),
  contentId: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The identifier for a specific version of a course'),
    ),
  ),
  createDefaultChannels: v.optional(v.boolean(), false),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  earlyCloseOffDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  hasEarlyCloseOff: v.optional(v.boolean()),
  identifier: v.optional(v.string()),
  isReadonly: v.optional(v.boolean()),
  metadata: v.optional(
    v.partial(
      v.strictObject({
        category: v.string(),
        level: v.string(),
        tags: v.array(v.string()),
        topic: v.string(),
      }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  rootContentId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
      ),
    ),
  ),
  start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  trailerVideoUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  useRelativeDates: v.optional(v.boolean(), false),
})

export type OfferingRequiredSchema = v.InferOutput<typeof OfferingRequiredSchema>

export const OfferingResponseSchema = v.partial(
  v.object({
    contentId: v.pipe(v.string(), v.minCodePoints(1)),
    coverImageUrl: v.pipe(v.string(), v.minCodePoints(1)),
    currency: v.string(),
    description: v.pipe(v.string(), v.minCodePoints(1)),
    earlyCloseOffDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    enrollmentLimit: v.number(),
    hasEarlyCloseOff: v.boolean(),
    id: v.string(),
    identifier: v.string(),
    isReadonly: v.boolean(),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    price: v.number(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    tasksEnabled: v.boolean(),
    trailerVideoUrl: v.pipe(v.string(), v.minCodePoints(1)),
  }),
)

export type OfferingResponseSchema = v.InferOutput<typeof OfferingResponseSchema>

export const OfferingUserSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  isFacilitator: v.optional(v.boolean(), false),
  isMarker: v.optional(v.boolean(), false),
  isReadonly: v.optional(v.boolean(), false),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  metadata: v.optional(UserMetadataSchema),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileRequestSchema),
  sendInvite: v.optional(v.boolean(), true),
  sendNotificationEmail: v.optional(v.boolean(), true),
})

export type OfferingUserSchema = v.InferOutput<typeof OfferingUserSchema>

export const OfferingUserAddResponseSchema = v.object({
  email: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  invite: v.optional(InviteSchema),
  isFacilitator: v.optional(v.boolean(), false),
  isMarker: v.optional(v.boolean(), false),
  isReadonly: v.optional(v.boolean(), false),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  metadata: v.optional(UserMetadataSchema),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileRequestSchema),
  sendInvite: v.optional(v.boolean(), true),
  sendNotificationEmail: v.optional(v.boolean(), true),
})

export type OfferingUserAddResponseSchema = v.InferOutput<typeof OfferingUserAddResponseSchema>

export const UserProfileSchema = v.partial(
  v.object({ displayName: v.string(), mobile: v.string() }),
)

export type UserProfileSchema = v.InferOutput<typeof UserProfileSchema>

export const OfferingUserResponseSchema = v.object({
  avatarUrl: v.optional(v.string()),
  email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1))),
  evaluatedBy: v.optional(v.array(v.string())),
  evaluates: v.optional(v.array(v.string())),
  firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  id: v.optional(v.string()),
  isFacilitator: v.optional(v.boolean(), false),
  isMarker: v.optional(v.boolean(), false),
  isReadonly: v.optional(v.boolean(), false),
  lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  markedBy: v.optional(v.array(v.string())),
  marks: v.optional(v.array(v.string())),
  personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  profile: v.optional(UserProfileSchema),
})

export type OfferingUserResponseSchema = v.InferOutput<typeof OfferingUserResponseSchema>

export const OrgRequestSchema = v.object({ id: v.optional(v.string()), name: v.string() })

export type OrgRequestSchema = v.InferOutput<typeof OrgRequestSchema>

export const OrgResponseSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type OrgResponseSchema = v.InferOutput<typeof OrgResponseSchema>

export const PortfolioActivationsSchema = v.partial(
  v.object({
    contentId: v.string(),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    info: v.string(),
    learnersCount: v.pipe(
      v.number(),
      v.description('number of learners in the offering, excluding facilitators and coaches'),
    ),
    metadata: v.partial(v.object({ rootContentId: v.string() })),
    name: v.string(),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type PortfolioActivationsSchema = v.InferOutput<typeof PortfolioActivationsSchema>

export const PortfolioLicenseResponseSchema = v.partial(
  v.object({ licenses: v.array(v.string()), owner: v.string() }),
)

export type PortfolioLicenseResponseSchema = v.InferOutput<typeof PortfolioLicenseResponseSchema>

export const PortfolioMetadataSchema = v.partial(
  v.strictObject({
    category: v.string(),
    level: v.string(),
    tags: v.array(v.string()),
    topic: v.string(),
  }),
)

export type PortfolioMetadataSchema = v.InferOutput<typeof PortfolioMetadataSchema>

export const PulseMCQOptionSchema = v.partial(v.object({ option: v.string(), value: v.boolean() }))

export type PulseMCQOptionSchema = v.InferOutput<typeof PulseMCQOptionSchema>

export const PulseSpatialOptionSchema = v.partial(
  v.object({
    option: v.string(),
    value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type PulseSpatialOptionSchema = v.InferOutput<typeof PulseSpatialOptionSchema>

export const PulseAnswerSchema = v.partial(
  v.object({
    multiChoiceAnswer: v.array(PulseMCQOptionSchema),
    spatialAnswer: v.array(PulseSpatialOptionSchema),
    textAnswer: v.string(),
  }),
)

export type PulseAnswerSchema = v.InferOutput<typeof PulseAnswerSchema>

export const PulseResponseSchema = v.partial(
  v.object({
    learnerFirstName: v.string(),
    learnerId: v.string(),
    learnerLastName: v.string(),
    pulseBaseId: v.string(),
    pulseInstanceId: v.string(),
    pulseQuestion: v.string(),
    pulseRunDurationMinutes: v.pipe(v.number(), v.integer()),
    pulseRunStart: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    pulseType: v.string(),
    response: PulseAnswerSchema,
    responseTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type PulseResponseSchema = v.InferOutput<typeof PulseResponseSchema>

export const QuizMarkResponseSchema = v.partial(
  v.object({
    attempts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastAttemptAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    learnerEmail: v.string(),
    learnerFullname: v.string(),
    learnerPersonId: v.string(),
    mark: v.string(),
    quizId: v.string(),
    quizTitle: v.string(),
  }),
)

export type QuizMarkResponseSchema = v.InferOutput<typeof QuizMarkResponseSchema>

export const RevokedResponseSchema = v.partial(
  v.object({
    badgeId: v.string(),
    badgeUrl: v.string(),
    revocationReason: v.string(),
    revoked: v.boolean(),
  }),
)

export type RevokedResponseSchema = v.InferOutput<typeof RevokedResponseSchema>

export const SocialNotesResponseSchema = v.partial(
  v.object({
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    pageId: v.string(),
    personId: v.string(),
    'social-note-content': v.string(),
    'social-note-paragraphId': v.string(),
    userId: v.string(),
  }),
)

export type SocialNotesResponseSchema = v.InferOutput<typeof SocialNotesResponseSchema>

export const SubmissionMarkResponseSchema = v.partial(
  v.object({
    assessmentId: v.string(),
    assessmentItemDetails: v.string(),
    assessmentItemName: v.string(),
    courseName: v.string(),
    files: v.array(DocumentSchema),
    html: v.string(),
    learnerEmail: v.string(),
    learnerFirstName: v.string(),
    learnerLastName: v.string(),
    learnerPersonId: v.string(),
    marks: v.array(MarkSchema),
    status: v.string(),
    submissionDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type SubmissionMarkResponseSchema = v.InferOutput<typeof SubmissionMarkResponseSchema>

export const SuspendedRequestSchema = v.partial(v.object({ suspended: v.boolean() }))

export type SuspendedRequestSchema = v.InferOutput<typeof SuspendedRequestSchema>

export const TransferRequestSchema = v.partial(
  v.object({ fromOfferingId: v.string(), sendInvite: v.boolean(), toOfferingId: v.string() }),
)

export type TransferRequestSchema = v.InferOutput<typeof TransferRequestSchema>

export const UnitReactionsFeedbackSchema = v.partial(
  v.object({ 'thumbs-down': v.number(), 'thumbs-up': v.number() }),
)

export type UnitReactionsFeedbackSchema = v.InferOutput<typeof UnitReactionsFeedbackSchema>

export const UnitReactionsAnalyticsResponseSchema = v.partial(
  v.object({ feedback: UnitReactionsFeedbackSchema, pageId: v.boolean() }),
)

export type UnitReactionsAnalyticsResponseSchema = v.InferOutput<
  typeof UnitReactionsAnalyticsResponseSchema
>

export const UserBadgeSchema = v.partial(
  v.object({
    awardedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    badgeExpiry: v.partial(
      v.object({
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        expires: v.boolean(),
      }),
    ),
    badgeUrl: v.string(),
    criterias: CriteriaSchema,
    description: v.string(),
    offeringId: v.string(),
    openBadge: OpenBadgeClassSchema,
    title: v.string(),
  }),
)

export type UserBadgeSchema = v.InferOutput<typeof UserBadgeSchema>

export const UserPermissionSchema = v.partial(
  v.object({
    email: v.string(),
    isBuilder: v.boolean(),
    isReviewer: v.boolean(),
    name: v.string(),
  }),
)

export type UserPermissionSchema = v.InferOutput<typeof UserPermissionSchema>

export const UserResponseSchema = v.partial(
  v.object({
    avatarUrl: v.string(),
    email: v.pipe(v.string(), v.email(), v.minCodePoints(1)),
    firstAccessAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    firstName: v.pipe(v.string(), v.minCodePoints(1)),
    id: v.string(),
    invite: InviteSchema,
    lastAccessAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastName: v.pipe(v.string(), v.minCodePoints(1)),
    metadata: UserMetadataSchema,
    personId: v.pipe(v.string(), v.minCodePoints(1)),
    profile: UserProfileSchema,
  }),
)

export type UserResponseSchema = v.InferOutput<typeof UserResponseSchema>

export const HttpPostSchema = v.partial(
  v.object({
    attachments: v.array(DocumentResponseSchema),
    content: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    email: v.string(),
    id: v.string(),
    isFacilitatorPost: v.boolean(),
    moderation: ModerationSchema,
    title: v.string(),
  }),
)

export type HttpPostSchema = v.InferOutput<typeof HttpPostSchema>
