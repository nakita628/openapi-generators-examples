import { type } from 'arktype'

export const ActionsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ActionsSchema = typeof ActionsSchema.infer

export const ActionsCommentsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ActionsCommentsSchema = typeof ActionsCommentsSchema.infer

export const ActionsTextSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ActionsTextSchema = typeof ActionsTextSchema.infer

export const BoardsSchema = type({
  'closed?': type('string').describe(' true or false'),
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'idBoardSource?': type('string').describe('The id of the board to copy into the new board'),
  'idOrganization?': type('string').describe(
    'The id or name of the organization to add the board to.',
  ),
  'keepFromSource?': type('string').describe('Components of the source board to copy.'),
  'labelNames/blue?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/green?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/orange?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/purple?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/red?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/yellow?': type('string').describe('a string with a length from 0 to 16384'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'powerUps?': type('string').describe(
    'all or a comma-separated list of: calendar, cardAging, recap or voting',
  ),
  'prefs/background?': type('string').describe(
    'A standard background name, or the id of a custom background',
  ),
  'prefs/calendarFeedEnabled?': type('string').describe(' true or false'),
  'prefs/cardAging?': type('string').describe('One of: pirate or regular'),
  'prefs/cardCovers?': type('string').describe(' true or false'),
  'prefs/comments?': type('string').describe('One of: disabled, members, observers, org or public'),
  'prefs/invitations?': type('string').describe('One of: admins or members'),
  'prefs/permissionLevel?': type('string').describe('One of: org, private or public'),
  'prefs/selfJoin?': type('string').describe(' true or false'),
  'prefs/voting?': type('string').describe('One of: disabled, members, observers, org or public'),
  'prefs_background?': type('string').describe('a string with a length from 0 to 16384'),
  'prefs_cardAging?': type('string').describe('One of: pirate or regular'),
  'prefs_cardCovers?': type('string').describe(' true or false'),
  'prefs_comments?': type('string').describe('One of: disabled, members, observers, org or public'),
  'prefs_invitations?': type('string').describe('One of: admins or members'),
  'prefs_permissionLevel?': type('string').describe('One of: org, private or public'),
  'prefs_selfJoin?': type('string').describe(' true or false'),
  'prefs_voting?': type('string').describe('One of: disabled, members, observers, org or public'),
  'subscribed?': type('string').describe(' true or false'),
})

export type BoardsSchema = typeof BoardsSchema.infer

export const BoardsChecklistsSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
})

export type BoardsChecklistsSchema = typeof BoardsChecklistsSchema.infer

export const BoardsClosedSchema = type({ 'value?': type('string').describe(' true or false') })

export type BoardsClosedSchema = typeof BoardsClosedSchema.infer

export const BoardsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type BoardsDescSchema = typeof BoardsDescSchema.infer

export const BoardsIdOrganizationSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type BoardsIdOrganizationSchema = typeof BoardsIdOrganizationSchema.infer

export const BoardsLabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
})

export type BoardsLabelsSchema = typeof BoardsLabelsSchema.infer

export const BoardsListsSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type BoardsListsSchema = typeof BoardsListsSchema.infer

export const BoardsMembersSchema = type({
  'email?': type('string').describe('An email address'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type BoardsMembersSchema = typeof BoardsMembersSchema.infer

export const BoardsMembershipsSchema = type({
  'member_fields?': type('string').describe(
    'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type BoardsMembershipsSchema = typeof BoardsMembershipsSchema.infer

export const BoardsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type BoardsNameSchema = typeof BoardsNameSchema.infer

export const BoardsPowerUpsSchema = type({
  'value?': type('string').describe('One of: calendar, cardAging, recap or voting'),
})

export type BoardsPowerUpsSchema = typeof BoardsPowerUpsSchema.infer

export const BoardsSubscribedSchema = type({ 'value?': type('string').describe(' true or false') })

export type BoardsSubscribedSchema = typeof BoardsSubscribedSchema.infer

export const CardsSchema = type({
  'closed?': type('string').describe(' true or false'),
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'due?': type('string').describe('A date, or null'),
  'fileSource?': type('string').describe('A file'),
  'idAttachmentCover?': type('string').describe(
    'Id of the image attachment of this card to use as its cover, or null for no cover',
  ),
  'idBoard?': type('string').describe('id of the board the card should be moved to'),
  'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
  'idLabels?': type('string').describe(
    'A comma-separated list of objectIds, 24-character hex strings',
  ),
  'idList?': type('string').describe('id of the list that the card should be added to'),
  'idMembers?': type('string').describe(
    'A comma-separated list of objectIds, 24-character hex strings',
  ),
  'keepFromSource?': type('string').describe(
    'Properties of the card to copy over from the source.',
  ),
  'labels?': type('string').describe(
    'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
  ),
  'name?': type('string').describe(
    'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
  ),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'subscribed?': type('string').describe(' true or false'),
  'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
})

export type CardsSchema = typeof CardsSchema.infer

export const CardsActionsCommentsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
})

export type CardsActionsCommentsSchema = typeof CardsActionsCommentsSchema.infer

export const CardsAttachmentsSchema = type({
  'file?': type('string').describe('A file'),
  'mimeType?': type('string').describe('a string with a length from 0 to 256'),
  'name?': type('string').describe('a string with a length from 0 to 256'),
  'url?': type('string').describe('A URL starting with http:// or https:// or null'),
})

export type CardsAttachmentsSchema = typeof CardsAttachmentsSchema.infer

export const CardsChecklistCheckItemSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type CardsChecklistCheckItemSchema = typeof CardsChecklistCheckItemSchema.infer

export const CardsChecklistCheckItemNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type CardsChecklistCheckItemNameSchema = typeof CardsChecklistCheckItemNameSchema.infer

export const CardsChecklistCheckItemPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type CardsChecklistCheckItemPosSchema = typeof CardsChecklistCheckItemPosSchema.infer

export const CardsChecklistCheckItemStateSchema = type({
  'value?': type('string').describe('One of: complete, false, incomplete or true'),
})

export type CardsChecklistCheckItemStateSchema = typeof CardsChecklistCheckItemStateSchema.infer

export const CardsChecklistIdChecklistCurrentCheckItemSchema = type({
  'idChecklist?': type('string').describe('An id, or null'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'state?': type('string').describe('One of: complete, false, incomplete or true'),
})

export type CardsChecklistIdChecklistCurrentCheckItemSchema =
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema.infer

export const CardsChecklistsSchema = type({
  'idChecklistSource?': type('string').describe(
    'The id of the source checklist to copy into a new checklist.',
  ),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'value?': type('string').describe(
    'The id of the checklist to add to the card, or null to create a new one.',
  ),
})

export type CardsChecklistsSchema = typeof CardsChecklistsSchema.infer

export const CardsClosedSchema = type({ 'value?': type('string').describe(' true or false') })

export type CardsClosedSchema = typeof CardsClosedSchema.infer

export const CardsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type CardsDescSchema = typeof CardsDescSchema.infer

export const CardsDueSchema = type({ 'value?': type('string').describe('A date, or null') })

export type CardsDueSchema = typeof CardsDueSchema.infer

export const CardsIdAttachmentCoverSchema = type({
  'value?': type('string').describe(
    'Id of the image attachment of this card to use as its cover, or null for no cover',
  ),
})

export type CardsIdAttachmentCoverSchema = typeof CardsIdAttachmentCoverSchema.infer

export const CardsIdBoardSchema = type({
  'idList?': type('string').describe(
    'id of the list that the card should be moved to on the new board',
  ),
  'value?': type('string').describe('id of the board the card should be moved to'),
})

export type CardsIdBoardSchema = typeof CardsIdBoardSchema.infer

export const CardsIdLabelsSchema = type({
  'value?': type('string').describe('The id of the label to add'),
})

export type CardsIdLabelsSchema = typeof CardsIdLabelsSchema.infer

export const CardsIdListSchema = type({
  'value?': type('string').describe('id of the list the card should be moved to'),
})

export type CardsIdListSchema = typeof CardsIdListSchema.infer

export const CardsIdMembersSchema = type({
  'value?': type('string').describe('The id of the member to add to the card'),
})

export type CardsIdMembersSchema = typeof CardsIdMembersSchema.infer

export const CardsLabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'value?': type('string').describe(
    'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
  ),
})

export type CardsLabelsSchema = typeof CardsLabelsSchema.infer

export const CardsMembersVotedSchema = type({
  'value?': type('string').describe('The id of the member to vote &#39;yes&#39; on the card'),
})

export type CardsMembersVotedSchema = typeof CardsMembersVotedSchema.infer

export const CardsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type CardsNameSchema = typeof CardsNameSchema.infer

export const CardsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type CardsPosSchema = typeof CardsPosSchema.infer

export const CardsStickersSchema = type({
  'image?': type('string').describe('a string with a length from 0 to 16384'),
  'left?': type('string').describe('undefined'),
  'rotate?': type('string').describe('undefined'),
  'top?': type('string').describe('undefined'),
  'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
})

export type CardsStickersSchema = typeof CardsStickersSchema.infer

export const CardsSubscribedSchema = type({ 'value?': type('string').describe(' true or false') })

export type CardsSubscribedSchema = typeof CardsSubscribedSchema.infer

export const ChecklistsSchema = type({
  'idBoard?': type('string').describe('id of the board that the checklist should be added to'),
  'idCard?': type('string').describe('id of the card that the checklist should be added to'),
  'idChecklistSource?': type('string').describe(
    'The id of the source checklist to copy into a new checklist.',
  ),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type ChecklistsSchema = typeof ChecklistsSchema.infer

export const ChecklistsCheckItemsSchema = type({
  'checked?': type('string').describe(' true or false'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type ChecklistsCheckItemsSchema = typeof ChecklistsCheckItemsSchema.infer

export const ChecklistsIdCardSchema = type({
  'value?': type('string').describe('The id of the card that the checklist is on'),
})

export type ChecklistsIdCardSchema = typeof ChecklistsIdCardSchema.infer

export const ChecklistsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ChecklistsNameSchema = typeof ChecklistsNameSchema.infer

export const ChecklistsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type ChecklistsPosSchema = typeof ChecklistsPosSchema.infer

export const LabelNamesBlueSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesBlueSchema = typeof LabelNamesBlueSchema.infer

export const LabelNamesGreenSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesGreenSchema = typeof LabelNamesGreenSchema.infer

export const LabelNamesOrangeSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesOrangeSchema = typeof LabelNamesOrangeSchema.infer

export const LabelNamesPurpleSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesPurpleSchema = typeof LabelNamesPurpleSchema.infer

export const LabelNamesRedSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesRedSchema = typeof LabelNamesRedSchema.infer

export const LabelNamesYellowSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesYellowSchema = typeof LabelNamesYellowSchema.infer

export const LabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'idBoard?': type('string').describe('An id'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelsSchema = typeof LabelsSchema.infer

export const LabelsColorSchema = type({
  'value?': type('string').describe('A valid label color or null'),
})

export type LabelsColorSchema = typeof LabelsColorSchema.infer

export const LabelsNameSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelsNameSchema = typeof LabelsNameSchema.infer

export const ListsSchema = type({
  'closed?': type('string').describe(' true or false'),
  'idBoard?': type('string').describe('id of the board that the list should be added to'),
  'idListSource?': type('string').describe('The id of the list to copy into a new list.'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'subscribed?': type('string').describe(' true or false'),
})

export type ListsSchema = typeof ListsSchema.infer

export const ListsCardsSchema = type({
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'due?': type('string').describe('A date, or null'),
  'idMembers?': type('string').describe(
    'A comma-separated list of objectIds, 24-character hex strings',
  ),
  'labels?': type('string').describe(
    'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
  ),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ListsCardsSchema = typeof ListsCardsSchema.infer

export const ListsClosedSchema = type({ 'value?': type('string').describe(' true or false') })

export type ListsClosedSchema = typeof ListsClosedSchema.infer

export const ListsIdBoardSchema = type({
  'pos?': type('string').describe('position of the list on the new board'),
  'value?': type('string').describe('id of the board the list should be moved to'),
})

export type ListsIdBoardSchema = typeof ListsIdBoardSchema.infer

export const ListsMoveAllCardsSchema = type({
  'idBoard?': type('string').describe('id of the board that the cards should be moved to'),
})

export type ListsMoveAllCardsSchema = typeof ListsMoveAllCardsSchema.infer

export const ListsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ListsNameSchema = typeof ListsNameSchema.infer

export const ListsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type ListsPosSchema = typeof ListsPosSchema.infer

export const ListsSubscribedSchema = type({ 'value?': type('string').describe(' true or false') })

export type ListsSubscribedSchema = typeof ListsSubscribedSchema.infer

export const MembersSchema = type({
  'avatarSource?': type('string').describe('One of: gravatar, none or upload'),
  'bio?': type('string').describe('a string with a length from 0 to 16384'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'initials?': type('string').describe(
    'A string with a length from 1 to 4.  Cannot begin or end with a space',
  ),
  'prefs/colorBlind?': type('string').describe(' true or false'),
  'prefs/locale?': type('string').describe('a string with a length from 0 to 255'),
  'prefs/minutesBetweenSummaries?': type('string').describe('-1 (disabled), 1 or 60'),
  'username?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
})

export type MembersSchema = typeof MembersSchema.infer

export const MembersAvatarSchema = type({ 'file?': type('string').describe('A file') })

export type MembersAvatarSchema = typeof MembersAvatarSchema.infer

export const MembersAvatarSourceSchema = type({
  'value?': type('string').describe('One of: gravatar, none or upload'),
})

export type MembersAvatarSourceSchema = typeof MembersAvatarSourceSchema.infer

export const MembersBioSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type MembersBioSchema = typeof MembersBioSchema.infer

export const MembersBoardBackgroundsSchema = type({
  'brightness?': type('string').describe('One of: dark, light or unknown'),
  'file?': type('string').describe('A file'),
  'tile?': type('string').describe(' true or false'),
})

export type MembersBoardBackgroundsSchema = typeof MembersBoardBackgroundsSchema.infer

export const MembersBoardStarsSchema = type({
  'idBoard?': type('string').describe('The id of the board to star'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type MembersBoardStarsSchema = typeof MembersBoardStarsSchema.infer

export const MembersBoardStarsIdBoardSchema = type({ 'value?': type('string').describe('An id') })

export type MembersBoardStarsIdBoardSchema = typeof MembersBoardStarsIdBoardSchema.infer

export const MembersBoardStarsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type MembersBoardStarsPosSchema = typeof MembersBoardStarsPosSchema.infer

export const MembersCustomBoardBackgroundsSchema = type({
  'brightness?': type('string').describe('One of: dark, light or unknown'),
  'file?': type('string').describe('A file'),
  'tile?': type('string').describe(' true or false'),
})

export type MembersCustomBoardBackgroundsSchema = typeof MembersCustomBoardBackgroundsSchema.infer

export const MembersCustomEmojiSchema = type({
  'file?': type('string').describe('A file'),
  'name?': type('string').describe('a string with a length from 2 to 64'),
})

export type MembersCustomEmojiSchema = typeof MembersCustomEmojiSchema.infer

export const MembersCustomStickersSchema = type({ 'file?': type('string').describe('A file') })

export type MembersCustomStickersSchema = typeof MembersCustomStickersSchema.infer

export const MembersFullNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
})

export type MembersFullNameSchema = typeof MembersFullNameSchema.infer

export const MembersInitialsSchema = type({
  'value?': type('string').describe(
    'A string with a length from 1 to 4.  Cannot begin or end with a space',
  ),
})

export type MembersInitialsSchema = typeof MembersInitialsSchema.infer

export const MembersOneTimeMessagesDismissedSchema = type({
  'value?': type('string').describe('Type of message dismissed'),
})

export type MembersOneTimeMessagesDismissedSchema =
  typeof MembersOneTimeMessagesDismissedSchema.infer

export const MembersSavedSearchesSchema = type({
  'name?': type('string').describe('A non-empty string with at least one non-space character'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'query?': type('string').describe('a string with a length from 1 to 16384'),
})

export type MembersSavedSearchesSchema = typeof MembersSavedSearchesSchema.infer

export const MembersSavedSearchesNameSchema = type({
  'value?': type('string').describe('A non-empty string with at least one non-space character'),
})

export type MembersSavedSearchesNameSchema = typeof MembersSavedSearchesNameSchema.infer

export const MembersSavedSearchesPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type MembersSavedSearchesPosSchema = typeof MembersSavedSearchesPosSchema.infer

export const MembersSavedSearchesQuerySchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type MembersSavedSearchesQuerySchema = typeof MembersSavedSearchesQuerySchema.infer

export const MembersUsernameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
})

export type MembersUsernameSchema = typeof MembersUsernameSchema.infer

export const MyPrefsEmailPositionSchema = type({
  'value?': type('string').describe('One of: bottom or top'),
})

export type MyPrefsEmailPositionSchema = typeof MyPrefsEmailPositionSchema.infer

export const MyPrefsIdEmailListSchema = type({ 'value?': type('string').describe('An id') })

export type MyPrefsIdEmailListSchema = typeof MyPrefsIdEmailListSchema.infer

export const MyPrefsShowListGuideSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowListGuideSchema = typeof MyPrefsShowListGuideSchema.infer

export const MyPrefsShowSidebarSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebarSchema = typeof MyPrefsShowSidebarSchema.infer

export const MyPrefsShowSidebarActivitySchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebarActivitySchema = typeof MyPrefsShowSidebarActivitySchema.infer

export const MyPrefsShowSidebarBoardActionsSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebarBoardActionsSchema = typeof MyPrefsShowSidebarBoardActionsSchema.infer

export const MyPrefsShowSidebarMembersSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebarMembersSchema = typeof MyPrefsShowSidebarMembersSchema.infer

export const NotificationsSchema = type({ 'unread?': type('string').describe(' true or false') })

export type NotificationsSchema = typeof NotificationsSchema.infer

export const NotificationsUnreadSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type NotificationsUnreadSchema = typeof NotificationsUnreadSchema.infer

export const OrganizationsSchema = type({
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'displayName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'prefs/associatedDomain?': type('string').describe('The google apps domain to link this org to.'),
  'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
  'prefs/boardVisibilityRestrict/private?': type('string').describe('One of: admin, none or org'),
  'prefs/boardVisibilityRestrict/public?': type('string').describe('One of: admin, none or org'),
  'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
  'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
  'prefs/orgInviteRestrict?': type('string').describe(
    'An email address with optional expansion tokens',
  ),
  'prefs/permissionLevel?': type('string').describe('One of: private or public'),
  'website?': type('string').describe('A URL starting with http:// or https:// or null'),
})

export type OrganizationsSchema = typeof OrganizationsSchema.infer

export const OrganizationsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type OrganizationsDescSchema = typeof OrganizationsDescSchema.infer

export const OrganizationsDisplayNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
})

export type OrganizationsDisplayNameSchema = typeof OrganizationsDisplayNameSchema.infer

export const OrganizationsLogoSchema = type({ 'file?': type('string').describe('A file') })

export type OrganizationsLogoSchema = typeof OrganizationsLogoSchema.infer

export const OrganizationsMembersSchema = type({
  'email?': type('string').describe('An email address'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type OrganizationsMembersSchema = typeof OrganizationsMembersSchema.infer

export const OrganizationsMembersDeactivatedSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type OrganizationsMembersDeactivatedSchema =
  typeof OrganizationsMembersDeactivatedSchema.infer

export const OrganizationsMembershipsSchema = type({
  'member_fields?': type('string').describe(
    'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type OrganizationsMembershipsSchema = typeof OrganizationsMembershipsSchema.infer

export const OrganizationsNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
})

export type OrganizationsNameSchema = typeof OrganizationsNameSchema.infer

export const OrganizationsWebsiteSchema = type({
  'value?': type('string').describe('A URL starting with http:// or https:// or null'),
})

export type OrganizationsWebsiteSchema = typeof OrganizationsWebsiteSchema.infer

export const PrefsAssociatedDomainSchema = type({
  'value?': type('string').describe('The google apps domain to link this org to.'),
})

export type PrefsAssociatedDomainSchema = typeof PrefsAssociatedDomainSchema.infer

export const PrefsBackgroundSchema = type({
  'value?': type('string').describe('A standard background name, or the id of a custom background'),
})

export type PrefsBackgroundSchema = typeof PrefsBackgroundSchema.infer

export const PrefsBoardVisibilityRestrictSchema = type({
  'value?': type('string').describe('One of: admin, none or org'),
})

export type PrefsBoardVisibilityRestrictSchema = typeof PrefsBoardVisibilityRestrictSchema.infer

export const PrefsCalendarFeedEnabledSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type PrefsCalendarFeedEnabledSchema = typeof PrefsCalendarFeedEnabledSchema.infer

export const PrefsCardAgingSchema = type({
  'value?': type('string').describe('One of: pirate or regular'),
})

export type PrefsCardAgingSchema = typeof PrefsCardAgingSchema.infer

export const PrefsCardCoversSchema = type({ 'value?': type('string').describe(' true or false') })

export type PrefsCardCoversSchema = typeof PrefsCardCoversSchema.infer

export const PrefsColorBlindSchema = type({ 'value?': type('string').describe(' true or false') })

export type PrefsColorBlindSchema = typeof PrefsColorBlindSchema.infer

export const PrefsCommentsSchema = type({
  'value?': type('string').describe('One of: disabled, members, observers, org or public'),
})

export type PrefsCommentsSchema = typeof PrefsCommentsSchema.infer

export const PrefsExternalMembersDisabledSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type PrefsExternalMembersDisabledSchema = typeof PrefsExternalMembersDisabledSchema.infer

export const PrefsGoogleAppsVersionSchema = type({
  'value?': type('string').describe('a number from 1 to 2'),
})

export type PrefsGoogleAppsVersionSchema = typeof PrefsGoogleAppsVersionSchema.infer

export const PrefsInvitationsSchema = type({
  'value?': type('string').describe('One of: admins or members'),
})

export type PrefsInvitationsSchema = typeof PrefsInvitationsSchema.infer

export const PrefsLocaleSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 255'),
})

export type PrefsLocaleSchema = typeof PrefsLocaleSchema.infer

export const PrefsMinutesBetweenSummariesSchema = type({
  'value?': type('string').describe('-1 (disabled), 1 or 60'),
})

export type PrefsMinutesBetweenSummariesSchema = typeof PrefsMinutesBetweenSummariesSchema.infer

export const PrefsOrgInviteRestrictSchema = type({
  'value?': type('string').describe('An email address with optional expansion tokens'),
})

export type PrefsOrgInviteRestrictSchema = typeof PrefsOrgInviteRestrictSchema.infer

export const PrefsPermissionLevelSchema = type({
  'value?': type('string').describe('One of: private or public'),
})

export type PrefsPermissionLevelSchema = typeof PrefsPermissionLevelSchema.infer

export const PrefsSelfJoinSchema = type({ 'value?': type('string').describe(' true or false') })

export type PrefsSelfJoinSchema = typeof PrefsSelfJoinSchema.infer

export const PrefsVotingSchema = type({
  'value?': type('string').describe('One of: disabled, members, observers, org or public'),
})

export type PrefsVotingSchema = typeof PrefsVotingSchema.infer

export const SessionsSchema = type({
  'idBoard?': type('string').describe(
    'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
  ),
  'status?': type('string').describe('One of: active, disconnected or idle'),
})

export type SessionsSchema = typeof SessionsSchema.infer

export const SessionsStatusSchema = type({
  'value?': type('string').describe('One of: active, disconnected or idle'),
})

export type SessionsStatusSchema = typeof SessionsStatusSchema.infer

export const TokensWebhooksSchema = type({
  'callbackURL?': type('string').describe('A valid URL that is reachable with a HEAD request'),
  'description?': type('string').describe('a string with a length from 0 to 16384'),
  'idModel?': type('string').describe('id of the model to be monitored'),
})

export type TokensWebhooksSchema = typeof TokensWebhooksSchema.infer

export const WebhooksSchema = type({
  'active?': type('string').describe(' true or false'),
  'callbackURL?': type('string').describe('A valid URL that is reachable with a HEAD request'),
  'description?': type('string').describe('a string with a length from 0 to 16384'),
  'idModel?': type('string').describe('id of the model that should be hooked'),
})

export type WebhooksSchema = typeof WebhooksSchema.infer

export const WebhooksActiveSchema = type({ 'value?': type('string').describe(' true or false') })

export type WebhooksActiveSchema = typeof WebhooksActiveSchema.infer

export const WebhooksCallbackURLSchema = type({
  'value?': type('string').describe('A valid URL that is reachable with a HEAD request'),
})

export type WebhooksCallbackURLSchema = typeof WebhooksCallbackURLSchema.infer

export const WebhooksDescriptionSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type WebhooksDescriptionSchema = typeof WebhooksDescriptionSchema.infer

export const WebhooksIdModelSchema = type({
  'value?': type('string').describe('id of the model to be monitored'),
})

export type WebhooksIdModelSchema = typeof WebhooksIdModelSchema.infer
