import * as v from 'valibot'

export const AnnunciatorMessageTypeSchema = v.picklist(['CommonsMain', 'LordsMain'])

export type AnnunciatorMessageTypeSchema = v.InferOutput<typeof AnnunciatorMessageTypeSchema>

export const ContentStyleSchema = v.picklist([
  'DividerSolid',
  'EmptyLine',
  'Member',
  'Footer',
  'AnsweringBody',
  'WestminsterHallInfo',
  'GrandCommitteeInfo',
  'DividerDotted',
  'DividerDashed',
  'Division',
  'Text150',
  'Text140',
  'Text130',
  'Text120',
  'Text110',
  'Text100',
  'Text90',
  'Text80',
  'Text70',
])

export type ContentStyleSchema = v.InferOutput<typeof ContentStyleSchema>

export const ContentTypeSchema = v.picklist([
  'Generic',
  'Member',
  'OralQuestionTime',
  'AnsweringBody',
  'Bill',
])

export type ContentTypeSchema = v.InferOutput<typeof ContentTypeSchema>

export const HorizontalAlignmentSchema = v.picklist(['Left', 'Right', 'Centre'])

export type HorizontalAlignmentSchema = v.InferOutput<typeof HorizontalAlignmentSchema>

export const HouseMembershipViewModelSchema = v.partial(
  v.strictObject({ membershipFrom: v.nullable(v.string()) }),
)

export type HouseMembershipViewModelSchema = v.InferOutput<typeof HouseMembershipViewModelSchema>

export const PartyViewModelSchema = v.partial(
  v.strictObject({
    backgroundColour: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type PartyViewModelSchema = v.InferOutput<typeof PartyViewModelSchema>

export const MemberViewModelSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestHouseMembership: HouseMembershipViewModelSchema,
    latestParty: PartyViewModelSchema,
    nameAddressAs: v.nullable(v.string()),
    nameDisplayAs: v.nullable(v.string()),
    nameFullTitle: v.nullable(v.string()),
    nameListAs: v.nullable(v.string()),
    thumbnailUrl: v.nullable(v.string()),
  }),
)

export type MemberViewModelSchema = v.InferOutput<typeof MemberViewModelSchema>

export const VerticalAlignmentSchema = v.picklist(['Top', 'Middle', 'Bottom'])

export type VerticalAlignmentSchema = v.InferOutput<typeof VerticalAlignmentSchema>

export const LineViewModelSchema = v.partial(
  v.strictObject({
    content: v.nullable(v.string()),
    contentAdditionalJson: v.nullable(v.string()),
    contentType: ContentTypeSchema,
    contentUrl: v.nullable(v.string()),
    displayOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    forceCapitalisation: v.boolean(),
    horizontalAlignment: HorizontalAlignmentSchema,
    member: MemberViewModelSchema,
    style: ContentStyleSchema,
    verticalAlignment: VerticalAlignmentSchema,
  }),
)

export type LineViewModelSchema = v.InferOutput<typeof LineViewModelSchema>

export const ScrollingMessageAlertTypeSchema = v.picklist([
  'Standard',
  'SecondaryChamber',
  'Alert',
  'SecurityNormal',
  'SecurityHigh',
])

export type ScrollingMessageAlertTypeSchema = v.InferOutput<typeof ScrollingMessageAlertTypeSchema>

export const ScrollingMessageViewModelSchema = v.partial(
  v.strictObject({
    alertType: ScrollingMessageAlertTypeSchema,
    content: v.nullable(v.string()),
    displayFrom: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    displayTo: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    verticalAlignment: VerticalAlignmentSchema,
  }),
)

export type ScrollingMessageViewModelSchema = v.InferOutput<typeof ScrollingMessageViewModelSchema>

export const SoundsSchema = v.picklist(['NewSlide', 'DivisionBell', 'Alert', 'GenericBeep'])

export type SoundsSchema = v.InferOutput<typeof SoundsSchema>

export const SlideTypeSchema = v.picklist([
  'Debate',
  'Division',
  'OralQuestionTime',
  'UrgentQuestion',
  'Statement',
  'Prayers',
  'HouseRisen',
  'Generic',
  'NotSitting',
  'PrimeMinistersQuestions',
  'PointsOfOrder',
  'BlankSlide',
])

export type SlideTypeSchema = v.InferOutput<typeof SlideTypeSchema>

export const SlideViewModelSchema = v.partial(
  v.strictObject({
    carouselDisplaySeconds: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    carouselOrder: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lines: v.nullable(v.array(LineViewModelSchema)),
    slideTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    soundToPlay: SoundsSchema,
    speakerTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: SlideTypeSchema,
  }),
)

export type SlideViewModelSchema = v.InferOutput<typeof SlideViewModelSchema>

export const MessageViewModelSchema = v.partial(
  v.strictObject({
    annunciatorDisabled: v.boolean(),
    annunciatorType: AnnunciatorMessageTypeSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSecurityOverride: v.boolean(),
    publishTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    scrollingMessages: v.nullable(v.array(ScrollingMessageViewModelSchema)),
    showCommonsBell: v.boolean(),
    showLordsBell: v.boolean(),
    slides: v.nullable(v.array(SlideViewModelSchema)),
  }),
)

export type MessageViewModelSchema = v.InferOutput<typeof MessageViewModelSchema>
