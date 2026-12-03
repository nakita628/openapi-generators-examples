import { type } from 'arktype'

export const AnsweredSchema = type("'Any' | 'Answered' | 'Unanswered'")

export type AnsweredSchema = typeof AnsweredSchema.infer

export const AttachmentViewModelSchema = type({
  'fileSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fileType?': 'string | null',
  'title?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type AttachmentViewModelSchema = typeof AttachmentViewModelSchema.infer

export const HouseEnumSchema = type("'Bicameral' | 'Commons' | 'Lords'")

export type HouseEnumSchema = typeof HouseEnumSchema.infer

export const DailyReportViewModelSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileSizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'house?': HouseEnumSchema,
  'url?': 'string | null',
  '+': 'reject',
})

export type DailyReportViewModelSchema = typeof DailyReportViewModelSchema.infer

export const LinkSchema = type({
  'href?': 'string | null',
  'method?': 'string | null',
  'rel?': 'string | null',
  '+': 'reject',
})

export type LinkSchema = typeof LinkSchema.infer

export const DailyReportViewModelItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': DailyReportViewModelSchema,
  '+': 'reject',
})

export type DailyReportViewModelItemSchema = typeof DailyReportViewModelItemSchema.infer

export const DailyReportViewModelSearchResultSchema = type({
  'results?': type(type(DailyReportViewModelItemSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DailyReportViewModelSearchResultSchema =
  typeof DailyReportViewModelSearchResultSchema.infer

export const GroupedQuestionViewModelSchema = type({
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'questionUin?': 'string | null',
  '+': 'reject',
})

export type GroupedQuestionViewModelSchema = typeof GroupedQuestionViewModelSchema.infer

export const StatementLinkTypeEnumSchema = type(
  "'CorrectedStatement' | 'CorrectedAnswer' | 'JointStatement'",
)

export type StatementLinkTypeEnumSchema = typeof StatementLinkTypeEnumSchema.infer

export const LinkedStatementsSchema = type({
  'linkDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'linkType?': StatementLinkTypeEnumSchema,
  'linkedStatementId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type LinkedStatementsSchema = typeof LinkedStatementsSchema.infer

export const MemberViewModelSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'listAs?': 'string | null',
  'memberFrom?': 'string | null',
  'name?': 'string | null',
  'party?': 'string | null',
  'partyAbbreviation?': 'string | null',
  'partyColour?': 'string | null',
  'thumbnailUrl?': 'string | null',
  '+': 'reject',
})

export type MemberViewModelSchema = typeof MemberViewModelSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
      type({ '+': 'reject' }).allows(value),
  ),
)

export type ProblemDetailsSchema = typeof ProblemDetailsSchema.infer

export const QuestionStatusEnumSchema = type("'NotAnswered' | 'AnsweredOnly' | 'AllQuestions'")

export type QuestionStatusEnumSchema = typeof QuestionStatusEnumSchema.infer

export const QuestionsViewModelSchema = type({
  'answerIsCorrection?': 'boolean | null',
  'answerIsHolding?': 'boolean | null',
  'answerText?': 'string | null',
  'answeringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'answeringBodyName?': 'string | null',
  'answeringMember?': MemberViewModelSchema,
  'answeringMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'askingMember?': MemberViewModelSchema,
  'askingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'attachmentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'attachments?': type(type(AttachmentViewModelSchema).array()).or('null'),
  'comparableAnswerText?': 'string | null',
  'correctingMember?': MemberViewModelSchema,
  'correctingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dateAnswerCorrected?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateAnswered?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateForAnswer?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateHoldingAnswer?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'groupedQuestions?': 'string[] | null',
  'groupedQuestionsDates?': type(type(GroupedQuestionViewModelSchema).array()).or('null'),
  'heading?': 'string | null',
  'house?': HouseEnumSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isNamedDay?': 'boolean',
  'isWithdrawn?': 'boolean',
  'memberHasInterest?': 'boolean',
  'originalAnswerText?': 'string | null',
  'questionText?': 'string | null',
  'uin?': 'string | null',
  '+': 'reject',
})

export type QuestionsViewModelSchema = typeof QuestionsViewModelSchema.infer

export const QuestionsViewModelItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': QuestionsViewModelSchema,
  '+': 'reject',
})

export type QuestionsViewModelItemSchema = typeof QuestionsViewModelItemSchema.infer

export const QuestionsViewModelSearchResultSchema = type({
  'results?': type(type(QuestionsViewModelItemSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type QuestionsViewModelSearchResultSchema = typeof QuestionsViewModelSearchResultSchema.infer

export const StatementsViewModelSchema = type({
  'answeringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'answeringBodyName?': 'string | null',
  'attachments?': type(type(AttachmentViewModelSchema).array()).or('null'),
  'dateMade?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasAttachments?': 'boolean',
  'hasLinkedStatements?': 'boolean',
  'house?': HouseEnumSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'linkedStatements?': type(type(LinkedStatementsSchema).array()).or('null'),
  'member?': MemberViewModelSchema,
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'memberRole?': 'string | null',
  'noticeNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string | null',
  'title?': 'string | null',
  'uin?': 'string | null',
  '+': 'reject',
})

export type StatementsViewModelSchema = typeof StatementsViewModelSchema.infer

export const StatementsViewModelItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': StatementsViewModelSchema,
  '+': 'reject',
})

export type StatementsViewModelItemSchema = typeof StatementsViewModelItemSchema.infer

export const StatementsViewModelSearchResultSchema = type({
  'results?': type(type(StatementsViewModelItemSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type StatementsViewModelSearchResultSchema =
  typeof StatementsViewModelSearchResultSchema.infer
