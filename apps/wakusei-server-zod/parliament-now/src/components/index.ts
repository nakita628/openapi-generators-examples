import * as z from 'zod'

export const AnnunciatorMessageTypeSchema = z.enum(['CommonsMain', 'LordsMain'])

export type AnnunciatorMessageTypeSchema = z.infer<typeof AnnunciatorMessageTypeSchema>

export const ContentStyleSchema = z.enum([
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

export type ContentStyleSchema = z.infer<typeof ContentStyleSchema>

export const ContentTypeSchema = z.enum([
  'Generic',
  'Member',
  'OralQuestionTime',
  'AnsweringBody',
  'Bill',
])

export type ContentTypeSchema = z.infer<typeof ContentTypeSchema>

export const HorizontalAlignmentSchema = z.enum(['Left', 'Right', 'Centre'])

export type HorizontalAlignmentSchema = z.infer<typeof HorizontalAlignmentSchema>

export const HouseMembershipViewModelSchema = z.strictObject({
  membershipFrom: z.string().nullable().exactOptional(),
})

export type HouseMembershipViewModelSchema = z.infer<typeof HouseMembershipViewModelSchema>

export const PartyViewModelSchema = z.strictObject({
  backgroundColour: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type PartyViewModelSchema = z.infer<typeof PartyViewModelSchema>

export const MemberViewModelSchema = z.strictObject({
  id: z.int32().exactOptional(),
  latestHouseMembership: HouseMembershipViewModelSchema.exactOptional(),
  latestParty: PartyViewModelSchema.exactOptional(),
  nameAddressAs: z.string().nullable().exactOptional(),
  nameDisplayAs: z.string().nullable().exactOptional(),
  nameFullTitle: z.string().nullable().exactOptional(),
  nameListAs: z.string().nullable().exactOptional(),
  thumbnailUrl: z.string().nullable().exactOptional(),
})

export type MemberViewModelSchema = z.infer<typeof MemberViewModelSchema>

export const VerticalAlignmentSchema = z.enum(['Top', 'Middle', 'Bottom'])

export type VerticalAlignmentSchema = z.infer<typeof VerticalAlignmentSchema>

export const LineViewModelSchema = z.strictObject({
  content: z.string().nullable().exactOptional(),
  contentAdditionalJson: z.string().nullable().exactOptional(),
  contentType: ContentTypeSchema.exactOptional(),
  contentUrl: z.string().nullable().exactOptional(),
  displayOrder: z.int32().exactOptional(),
  forceCapitalisation: z.boolean().exactOptional(),
  horizontalAlignment: HorizontalAlignmentSchema.exactOptional(),
  member: MemberViewModelSchema.exactOptional(),
  style: ContentStyleSchema.exactOptional(),
  verticalAlignment: VerticalAlignmentSchema.exactOptional(),
})

export type LineViewModelSchema = z.infer<typeof LineViewModelSchema>

export const ScrollingMessageAlertTypeSchema = z.enum([
  'Standard',
  'SecondaryChamber',
  'Alert',
  'SecurityNormal',
  'SecurityHigh',
])

export type ScrollingMessageAlertTypeSchema = z.infer<typeof ScrollingMessageAlertTypeSchema>

export const ScrollingMessageViewModelSchema = z.strictObject({
  alertType: ScrollingMessageAlertTypeSchema.exactOptional(),
  content: z.string().nullable().exactOptional(),
  displayFrom: z.iso.datetime({ offset: true }).exactOptional(),
  displayTo: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  verticalAlignment: VerticalAlignmentSchema.exactOptional(),
})

export type ScrollingMessageViewModelSchema = z.infer<typeof ScrollingMessageViewModelSchema>

export const SoundsSchema = z.enum(['NewSlide', 'DivisionBell', 'Alert', 'GenericBeep'])

export type SoundsSchema = z.infer<typeof SoundsSchema>

export const SlideTypeSchema = z.enum([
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

export type SlideTypeSchema = z.infer<typeof SlideTypeSchema>

export const SlideViewModelSchema = z.strictObject({
  carouselDisplaySeconds: z.int32().nullable().exactOptional(),
  carouselOrder: z.int32().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  lines: z.array(LineViewModelSchema).nullable().exactOptional(),
  slideTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  soundToPlay: SoundsSchema.exactOptional(),
  speakerTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  type: SlideTypeSchema.exactOptional(),
})

export type SlideViewModelSchema = z.infer<typeof SlideViewModelSchema>

export const MessageViewModelSchema = z.strictObject({
  annunciatorDisabled: z.boolean().exactOptional(),
  annunciatorType: AnnunciatorMessageTypeSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isSecurityOverride: z.boolean().exactOptional(),
  publishTime: z.iso.datetime({ offset: true }).exactOptional(),
  scrollingMessages: z.array(ScrollingMessageViewModelSchema).nullable().exactOptional(),
  showCommonsBell: z.boolean().exactOptional(),
  showLordsBell: z.boolean().exactOptional(),
  slides: z.array(SlideViewModelSchema).nullable().exactOptional(),
})

export type MessageViewModelSchema = z.infer<typeof MessageViewModelSchema>
