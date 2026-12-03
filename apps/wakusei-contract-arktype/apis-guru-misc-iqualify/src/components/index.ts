import { type } from 'arktype'

export const ActivationResponseSchema = type({
  'end?': 'string',
  'id?': 'string',
  'info?': 'string',
  'learnersCount?': type('string').describe(
    'number of learners in the offering, excluding facilitators and coaches',
  ),
  'metadata?': type({ 'rootContentId?': 'string' }),
  'name?': 'string',
  'start?': 'string',
})

export type ActivationResponseSchema = typeof ActivationResponseSchema.infer

export const ActivityAttemptOpenResponseFeedbackSchema = type({
  'facilitatorEmail?': 'string',
  'text?': 'string',
})

export type ActivityAttemptOpenResponseFeedbackSchema =
  typeof ActivityAttemptOpenResponseFeedbackSchema.infer

export const ActivityAttemptOpenResponseFilesSchema = type({
  'filename?': 'string',
  'mimetype?': 'string',
  'size?': 'string',
  'url?': 'string',
})

export type ActivityAttemptOpenResponseFilesSchema =
  typeof ActivityAttemptOpenResponseFilesSchema.infer

export const ActivityAttemptOpenResponseSchema = type({
  'activityId?': 'string',
  'activityType?': 'string',
  'feedback?': ActivityAttemptOpenResponseFeedbackSchema,
  'learnerEmail?': 'string',
  'offeringId?': 'string',
  'responseText?': 'string',
  'uploadedFiles?': ActivityAttemptOpenResponseFilesSchema,
})

export type ActivityAttemptOpenResponseSchema = typeof ActivityAttemptOpenResponseSchema.infer

export const AssessmentSchema = type({
  'content?': 'string',
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'markNumber?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markType?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'openDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AssessmentSchema = typeof AssessmentSchema.infer

export const AssessmentGroupRequiredSchema = type({
  title: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AssessmentGroupRequiredSchema = typeof AssessmentGroupRequiredSchema.infer

export const AssessmentGroupResponseSchema = type({
  'createdAt?': 'string',
  'id?': 'string',
  'title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AssessmentGroupResponseSchema = typeof AssessmentGroupResponseSchema.infer

export const DocumentSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'filename?': 'string',
  'id?': 'string',
  'mimetype?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'url?': 'string',
})

export type DocumentSchema = typeof DocumentSchema.infer

export const ThemeResponseSchema = type({ 'filter?': 'string', 'numberOfQuestions?': 'string' })

export type ThemeResponseSchema = typeof ThemeResponseSchema.infer

export const UserMetadataSchema = type({ 'tags?': 'string[]', '+': 'reject' })

export type UserMetadataSchema = typeof UserMetadataSchema.infer

export const UserProfileRequestSchema = type({ 'displayName?': 'string' })

export type UserProfileRequestSchema = typeof UserProfileRequestSchema.infer

export const UserSchema = type({
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileRequestSchema,
  'sendInvite?': 'boolean',
  '+': 'reject',
})

export type UserSchema = typeof UserSchema.infer

export const AssessmentPendingSubmissionSchema = type({
  'content?': 'string',
  'documents?': type(DocumentSchema).array(),
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'durationMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string',
  'hidden?': 'boolean',
  'id?': 'string',
  'markNumber?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markType?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'maxAttempts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offeringId?': 'string',
  'offeringName?': 'string',
  'openDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pid?': 'string',
  'points?': 'string',
  'themes?': type(ThemeResponseSchema).array(),
  'title?': 'string',
  'totalQuestions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalThemes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string',
  'users?': type(UserSchema).array(),
})

export type AssessmentPendingSubmissionSchema = typeof AssessmentPendingSubmissionSchema.infer

export const AssessmentResponseSchema = type({
  'content?': 'string',
  'documents?': type(DocumentSchema).array(),
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'durationMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string',
  'hidden?': 'boolean',
  'id?': 'string',
  'markNumber?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markType?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'maxAttempts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'openDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pid?': 'string',
  'points?': 'string',
  'themes?': type(ThemeResponseSchema).array(),
  'title?': 'string',
  'totalQuestions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalThemes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string',
})

export type AssessmentResponseSchema = typeof AssessmentResponseSchema.infer

export const AssignmentMarkResponseSchema = type({
  'assessmentId?': 'string',
  'assessmentItemDetails?': 'string',
  'assessmentItemName?': 'string',
  'courseName?': 'string',
  'learnerEmail?': 'string',
  'learnerFirstName?': 'string',
  'learnerLastName?': 'string',
  'learnerPersonId?': 'string',
  'mark?': 'string',
  'markFeedback?': 'string',
  'markedBy?': 'string',
  'markedByEvaluator?': 'boolean',
  'markedByFacilitator?': 'boolean',
  'markedByMarker?': 'boolean',
  'markedDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'submissionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AssignmentMarkResponseSchema = typeof AssignmentMarkResponseSchema.infer

export const MarkFeedbackSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'feedback?': 'string',
  'feedbackBy?': 'string',
  'id?': 'string',
  'mark?': 'string',
  'markerId?': 'string',
})

export type MarkFeedbackSchema = typeof MarkFeedbackSchema.infer

export const MarkSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'feedback?': 'string',
  'id?': 'string',
  'mark?': 'string',
  'markFeedback?': type(MarkFeedbackSchema).array(),
  'markedBy?': 'string',
  'markerId?': 'string',
})

export type MarkSchema = typeof MarkSchema.infer

export const AssignmentsSchema = type({
  'files?': type(DocumentSchema).array(),
  'marks?': type(MarkSchema).array(),
  'status?': 'string',
  'submittedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AssignmentsSchema = typeof AssignmentsSchema.infer

export const AwardedResponseSchema = type({
  'awarded?': 'boolean',
  'badgeId?': 'string',
  'badgeUrl?': 'string',
})

export type AwardedResponseSchema = typeof AwardedResponseSchema.infer

export const BadgeExpirySchema = type({
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': 'boolean',
  'expiryType?': "'date' | 'timeframe'",
  'timeframeAmount?': 'number',
  'timeframeUnit?': "'days' | 'months' | 'years'",
})

export type BadgeExpirySchema = typeof BadgeExpirySchema.infer

export const CriteriaSchema = type({
  'hasCompletedCourse?': 'boolean',
  'hasPassedMandatoryAssessedQuizzes?': 'boolean',
})

export type CriteriaSchema = typeof CriteriaSchema.infer

export const OpenBadgeClassSchema = type({
  'criteria?': type({ 'narrative?': 'string', '+': 'reject' }),
  'description?': 'string',
  'id?': 'string',
  'image?': 'string',
  'issuer?': 'string',
  'name?': 'string',
  'type?': 'string',
})

export type OpenBadgeClassSchema = typeof OpenBadgeClassSchema.infer

export const BadgeSchema = type({
  'badgeExpiry?': BadgeExpirySchema,
  'badgeUrl?': 'string',
  'criterias?': CriteriaSchema,
  'description?': 'string',
  'openBadge?': OpenBadgeClassSchema,
  'title?': 'string',
})

export type BadgeSchema = typeof BadgeSchema.infer

export const ChannelSchema = type({
  'group?': type({ 'autoAssign?': 'boolean' }),
  'groupDiscussion?': 'boolean',
  'isBroadcastOnly?': 'boolean',
  'privateSupport?': 'boolean',
  'title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ChannelSchema = typeof ChannelSchema.infer

export const ChannelRequiredSchema = type({
  'isBroadcastOnly?': 'boolean',
  title: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ChannelRequiredSchema = typeof ChannelRequiredSchema.infer

export const ChannelResponseSchema = type({
  'id?': 'string',
  'isBroadcastOnly?': 'boolean',
  'title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ChannelResponseSchema = typeof ChannelResponseSchema.infer

export const ModeratorSchema = type({
  'avatarUrl?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
})

export type ModeratorSchema = typeof ModeratorSchema.infer

export const ModerationSchema = type({
  'isMuted?': 'boolean',
  'moderator?': ModeratorSchema,
  'reason?': 'string',
})

export type ModerationSchema = typeof ModerationSchema.infer

export const CommentSchema = type({
  'content?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': 'string',
  'id?': 'string',
  'isFacilitatorPost?': 'boolean',
  'moderation?': ModerationSchema,
  'parentCommentId?': 'string',
  'postId?': 'string',
})

export type CommentSchema = typeof CommentSchema.infer

export const LearningOutcomesSchema = type({ 'description?': 'string', 'id?': 'string' })

export type LearningOutcomesSchema = typeof LearningOutcomesSchema.infer

export const CourseMetaResponseSchema = type({
  'coverImageUrl?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'metadata?': type({
    'category?': 'string',
    'learning_outcomes?': type(LearningOutcomesSchema).array(),
    'level?': 'string',
    'rootContentId?': 'string',
    'tags?': 'string[]',
    'topic?': 'string',
  }),
  'name?': 'string',
  'tasksEnabled?': 'boolean',
})

export type CourseMetaResponseSchema = typeof CourseMetaResponseSchema.infer

export const CourseResponseSchema = type({
  'coverImageUrl?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'metadata?': type({ 'learning_outcomes?': type(LearningOutcomesSchema).array() }),
  'name?': 'string',
})

export type CourseResponseSchema = typeof CourseResponseSchema.infer

export const DocumentResponseSchema = type({
  'id?': 'string',
  'mimetype?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'url?': 'string',
})

export type DocumentResponseSchema = typeof DocumentResponseSchema.infer

export const ErrorSchema = type({ 'error?': type({ 'details?': 'string', 'name?': 'string' }) })

export type ErrorSchema = typeof ErrorSchema.infer

export const InviteSchema = type({
  'url?': type('string').describe('if sendInvite in request is false'),
})

export type InviteSchema = typeof InviteSchema.infer

export const LearnerOfferingDatesSchema = type({
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type LearnerOfferingDatesSchema = typeof LearnerOfferingDatesSchema.infer

export const LearnerProgressResponseSchema = type({
  'completion?': 'string',
  'courseId?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'lastLoggedInAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastName?': 'string',
  'personId?': 'string',
})

export type LearnerProgressResponseSchema = typeof LearnerProgressResponseSchema.infer

export const OfferingProgressRowSchema = type({ 'completion?': 'string', 'id?': 'string' })

export type OfferingProgressRowSchema = typeof OfferingProgressRowSchema.infer

export const LearnerResponseSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'offerings?': type(OfferingProgressRowSchema).array(),
  'personId?': 'string',
})

export type LearnerResponseSchema = typeof LearnerResponseSchema.infer

export const OfferingSchema = type({
  'badge?': type({
    'badgeExpiry?': BadgeExpirySchema,
    'description?': 'string',
    'requiresApproval?': 'boolean',
    'title?': 'string',
    '+': 'reject',
  }),
  'contentId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The identifier for a specific version of a course'),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasEarlyCloseOff?': 'boolean',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'metadata?': type({
    'category?': 'string',
    'level?': 'string',
    'tags?': 'string[]',
    'topic?': 'string',
    '+': 'reject',
  }),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'overview?': 'string',
  'rootContentId?': type('string').describe(
    'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'useRelativeDates?': 'boolean',
})

export type OfferingSchema = typeof OfferingSchema.infer

export const OfferingActivitiesResponseSchema = type({
  'activityId?': 'string',
  'time?': type('number').describe('expected minutes to complete'),
  'title?': 'string',
})

export type OfferingActivitiesResponseSchema = typeof OfferingActivitiesResponseSchema.infer

export const OfferingMetadataSchema = type({
  'category?': 'string',
  'level?': 'string',
  'rootContentId?': 'string',
  'tags?': 'string[]',
  'topic?': 'string',
  '+': 'reject',
})

export type OfferingMetadataSchema = typeof OfferingMetadataSchema.infer

export const OfferingMetadataResponseSchema = type({
  'contentId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'coverImageUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'currency?': 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enrollmentLimit?': 'number',
  'hasEarlyCloseOff?': 'boolean',
  'id?': 'string',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'metadata?': OfferingMetadataSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'overview?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('content can contain html'),
  'price?': 'number',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tasksEnabled?': 'boolean',
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'useRelativeDates?': 'boolean',
})

export type OfferingMetadataResponseSchema = typeof OfferingMetadataResponseSchema.infer

export const OfferingRequiredSchema = type({
  'badge?': type({
    'badgeExpiry?': BadgeExpirySchema,
    'description?': 'string',
    'requiresApproval?': 'boolean',
    'title?': 'string',
    '+': 'reject',
  }),
  'contentId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The identifier for a specific version of a course'),
  'createDefaultChannels?': 'boolean',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasEarlyCloseOff?': 'boolean',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'metadata?': type({
    'category?': 'string',
    'level?': 'string',
    'tags?': 'string[]',
    'topic?': 'string',
    '+': 'reject',
  }),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'rootContentId?': type('string').describe(
    "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
  ),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'useRelativeDates?': 'boolean',
})

export type OfferingRequiredSchema = typeof OfferingRequiredSchema.infer

export const OfferingResponseSchema = type({
  'contentId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'coverImageUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'currency?': 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'earlyCloseOffDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enrollmentLimit?': 'number',
  'hasEarlyCloseOff?': 'boolean',
  'id?': 'string',
  'identifier?': 'string',
  'isReadonly?': 'boolean',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'price?': 'number',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tasksEnabled?': 'boolean',
  'trailerVideoUrl?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type OfferingResponseSchema = typeof OfferingResponseSchema.infer

export const OfferingUserSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'isFacilitator?': 'boolean',
  'isMarker?': 'boolean',
  'isReadonly?': 'boolean',
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileRequestSchema,
  'sendInvite?': 'boolean',
  'sendNotificationEmail?': 'boolean',
  '+': 'reject',
})

export type OfferingUserSchema = typeof OfferingUserSchema.infer

export const OfferingUserAddResponseSchema = type({
  'email?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'invite?': InviteSchema,
  'isFacilitator?': 'boolean',
  'isMarker?': 'boolean',
  'isReadonly?': 'boolean',
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileRequestSchema,
  'sendInvite?': 'boolean',
  'sendNotificationEmail?': 'boolean',
})

export type OfferingUserAddResponseSchema = typeof OfferingUserAddResponseSchema.infer

export const UserProfileSchema = type({ 'displayName?': 'string', 'mobile?': 'string' })

export type UserProfileSchema = typeof UserProfileSchema.infer

export const OfferingUserResponseSchema = type({
  'avatarUrl?': 'string',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'evaluatedBy?': 'string[]',
  'evaluates?': 'string[]',
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'isFacilitator?': 'boolean',
  'isMarker?': 'boolean',
  'isReadonly?': 'boolean',
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'markedBy?': 'string[]',
  'marks?': 'string[]',
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileSchema,
})

export type OfferingUserResponseSchema = typeof OfferingUserResponseSchema.infer

export const OrgRequestSchema = type({ 'id?': 'string', name: 'string' })

export type OrgRequestSchema = typeof OrgRequestSchema.infer

export const OrgResponseSchema = type({ 'id?': 'string', 'name?': 'string' })

export type OrgResponseSchema = typeof OrgResponseSchema.infer

export const PortfolioActivationsSchema = type({
  'contentId?': 'string',
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'info?': 'string',
  'learnersCount?': type('number').describe(
    'number of learners in the offering, excluding facilitators and coaches',
  ),
  'metadata?': type({ 'rootContentId?': 'string' }),
  'name?': 'string',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PortfolioActivationsSchema = typeof PortfolioActivationsSchema.infer

export const PortfolioLicenseResponseSchema = type({ 'licenses?': 'string[]', 'owner?': 'string' })

export type PortfolioLicenseResponseSchema = typeof PortfolioLicenseResponseSchema.infer

export const PortfolioMetadataSchema = type({
  'category?': 'string',
  'level?': 'string',
  'tags?': 'string[]',
  'topic?': 'string',
  '+': 'reject',
})

export type PortfolioMetadataSchema = typeof PortfolioMetadataSchema.infer

export const PulseMCQOptionSchema = type({ 'option?': 'string', 'value?': 'boolean' })

export type PulseMCQOptionSchema = typeof PulseMCQOptionSchema.infer

export const PulseSpatialOptionSchema = type({
  'option?': 'string',
  'value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type PulseSpatialOptionSchema = typeof PulseSpatialOptionSchema.infer

export const PulseAnswerSchema = type({
  'multiChoiceAnswer?': type(PulseMCQOptionSchema).array(),
  'spatialAnswer?': type(PulseSpatialOptionSchema).array(),
  'textAnswer?': 'string',
})

export type PulseAnswerSchema = typeof PulseAnswerSchema.infer

export const PulseResponseSchema = type({
  'learnerFirstName?': 'string',
  'learnerId?': 'string',
  'learnerLastName?': 'string',
  'pulseBaseId?': 'string',
  'pulseInstanceId?': 'string',
  'pulseQuestion?': 'string',
  'pulseRunDurationMinutes?': 'number.integer',
  'pulseRunStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pulseType?': 'string',
  'response?': PulseAnswerSchema,
  'responseTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PulseResponseSchema = typeof PulseResponseSchema.infer

export const QuizMarkResponseSchema = type({
  'attempts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastAttemptAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'learnerEmail?': 'string',
  'learnerFullname?': 'string',
  'learnerPersonId?': 'string',
  'mark?': 'string',
  'quizId?': 'string',
  'quizTitle?': 'string',
})

export type QuizMarkResponseSchema = typeof QuizMarkResponseSchema.infer

export const RevokedResponseSchema = type({
  'badgeId?': 'string',
  'badgeUrl?': 'string',
  'revocationReason?': 'string',
  'revoked?': 'boolean',
})

export type RevokedResponseSchema = typeof RevokedResponseSchema.infer

export const SocialNotesResponseSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'pageId?': 'string',
  'personId?': 'string',
  'social-note-content?': 'string',
  'social-note-paragraphId?': 'string',
  'userId?': 'string',
})

export type SocialNotesResponseSchema = typeof SocialNotesResponseSchema.infer

export const SubmissionMarkResponseSchema = type({
  'assessmentId?': 'string',
  'assessmentItemDetails?': 'string',
  'assessmentItemName?': 'string',
  'courseName?': 'string',
  'files?': type(DocumentSchema).array(),
  'html?': 'string',
  'learnerEmail?': 'string',
  'learnerFirstName?': 'string',
  'learnerLastName?': 'string',
  'learnerPersonId?': 'string',
  'marks?': type(MarkSchema).array(),
  'status?': 'string',
  'submissionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SubmissionMarkResponseSchema = typeof SubmissionMarkResponseSchema.infer

export const SuspendedRequestSchema = type({ 'suspended?': 'boolean' })

export type SuspendedRequestSchema = typeof SuspendedRequestSchema.infer

export const TransferRequestSchema = type({
  'fromOfferingId?': 'string',
  'sendInvite?': 'boolean',
  'toOfferingId?': 'string',
})

export type TransferRequestSchema = typeof TransferRequestSchema.infer

export const UnitReactionsFeedbackSchema = type({
  'thumbs-down?': 'number',
  'thumbs-up?': 'number',
})

export type UnitReactionsFeedbackSchema = typeof UnitReactionsFeedbackSchema.infer

export const UnitReactionsAnalyticsResponseSchema = type({
  'feedback?': UnitReactionsFeedbackSchema,
  'pageId?': 'boolean',
})

export type UnitReactionsAnalyticsResponseSchema = typeof UnitReactionsAnalyticsResponseSchema.infer

export const UserBadgeSchema = type({
  'awardedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'badgeExpiry?': type({
    'expirationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'expires?': 'boolean',
  }),
  'badgeUrl?': 'string',
  'criterias?': CriteriaSchema,
  'description?': 'string',
  'offeringId?': 'string',
  'openBadge?': OpenBadgeClassSchema,
  'title?': 'string',
})

export type UserBadgeSchema = typeof UserBadgeSchema.infer

export const UserPermissionSchema = type({
  'email?': 'string',
  'isBuilder?': 'boolean',
  'isReviewer?': 'boolean',
  'name?': 'string',
})

export type UserPermissionSchema = typeof UserPermissionSchema.infer

export const UserResponseSchema = type({
  'avatarUrl?': 'string',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firstAccessAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'firstName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'invite?': InviteSchema,
  'lastAccessAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'metadata?': UserMetadataSchema,
  'personId?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'profile?': UserProfileSchema,
})

export type UserResponseSchema = typeof UserResponseSchema.infer

export const HttpPostSchema = type({
  'attachments?': type(DocumentResponseSchema).array(),
  'content?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': 'string',
  'id?': 'string',
  'isFacilitatorPost?': 'boolean',
  'moderation?': ModerationSchema,
  'title?': 'string',
})

export type HttpPostSchema = typeof HttpPostSchema.infer
