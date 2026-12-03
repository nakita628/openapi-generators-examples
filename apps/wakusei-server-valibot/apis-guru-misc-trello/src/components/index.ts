import * as v from 'valibot'

export const ActionsSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ActionsSchema = v.InferOutput<typeof ActionsSchema>

export const ActionsCommentsSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ActionsCommentsSchema = v.InferOutput<typeof ActionsCommentsSchema>

export const ActionsTextSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ActionsTextSchema = v.InferOutput<typeof ActionsTextSchema>

export const BoardsSchema = v.partial(
  v.object({
    closed: v.pipe(v.string(), v.description(' true or false')),
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    idBoardSource: v.pipe(
      v.string(),
      v.description('The id of the board to copy into the new board'),
    ),
    idOrganization: v.pipe(
      v.string(),
      v.description('The id or name of the organization to add the board to.'),
    ),
    keepFromSource: v.pipe(v.string(), v.description('Components of the source board to copy.')),
    'labelNames/blue': v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'labelNames/green': v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'labelNames/orange': v.pipe(
      v.string(),
      v.description('a string with a length from 0 to 16384'),
    ),
    'labelNames/purple': v.pipe(
      v.string(),
      v.description('a string with a length from 0 to 16384'),
    ),
    'labelNames/red': v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'labelNames/yellow': v.pipe(
      v.string(),
      v.description('a string with a length from 0 to 16384'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    powerUps: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: calendar, cardAging, recap or voting'),
    ),
    'prefs/background': v.pipe(
      v.string(),
      v.description('A standard background name, or the id of a custom background'),
    ),
    'prefs/calendarFeedEnabled': v.pipe(v.string(), v.description(' true or false')),
    'prefs/cardAging': v.pipe(v.string(), v.description('One of: pirate or regular')),
    'prefs/cardCovers': v.pipe(v.string(), v.description(' true or false')),
    'prefs/comments': v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    'prefs/invitations': v.pipe(v.string(), v.description('One of: admins or members')),
    'prefs/permissionLevel': v.pipe(v.string(), v.description('One of: org, private or public')),
    'prefs/selfJoin': v.pipe(v.string(), v.description(' true or false')),
    'prefs/voting': v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    prefs_background: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    prefs_cardAging: v.pipe(v.string(), v.description('One of: pirate or regular')),
    prefs_cardCovers: v.pipe(v.string(), v.description(' true or false')),
    prefs_comments: v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    prefs_invitations: v.pipe(v.string(), v.description('One of: admins or members')),
    prefs_permissionLevel: v.pipe(v.string(), v.description('One of: org, private or public')),
    prefs_selfJoin: v.pipe(v.string(), v.description(' true or false')),
    prefs_voting: v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    subscribed: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type BoardsSchema = v.InferOutput<typeof BoardsSchema>

export const BoardsChecklistsSchema = v.partial(
  v.object({ name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type BoardsChecklistsSchema = v.InferOutput<typeof BoardsChecklistsSchema>

export const BoardsClosedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type BoardsClosedSchema = v.InferOutput<typeof BoardsClosedSchema>

export const BoardsDescSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type BoardsDescSchema = v.InferOutput<typeof BoardsDescSchema>

export const BoardsIdOrganizationSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type BoardsIdOrganizationSchema = v.InferOutput<typeof BoardsIdOrganizationSchema>

export const BoardsLabelsSchema = v.partial(
  v.object({
    color: v.pipe(v.string(), v.description('A valid label color or null')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
  }),
)

export type BoardsLabelsSchema = v.InferOutput<typeof BoardsLabelsSchema>

export const BoardsListsSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type BoardsListsSchema = v.InferOutput<typeof BoardsListsSchema>

export const BoardsMembersSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('An email address')),
    fullName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type BoardsMembersSchema = v.InferOutput<typeof BoardsMembersSchema>

export const BoardsMembershipsSchema = v.partial(
  v.object({
    member_fields: v.pipe(
      v.string(),
      v.description(
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      ),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type BoardsMembershipsSchema = v.InferOutput<typeof BoardsMembershipsSchema>

export const BoardsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type BoardsNameSchema = v.InferOutput<typeof BoardsNameSchema>

export const BoardsPowerUpsSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: calendar, cardAging, recap or voting')),
  }),
)

export type BoardsPowerUpsSchema = v.InferOutput<typeof BoardsPowerUpsSchema>

export const BoardsSubscribedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type BoardsSubscribedSchema = v.InferOutput<typeof BoardsSubscribedSchema>

export const CardsSchema = v.partial(
  v.object({
    closed: v.pipe(v.string(), v.description(' true or false')),
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    due: v.pipe(v.string(), v.description('A date, or null')),
    fileSource: v.pipe(v.string(), v.description('A file')),
    idAttachmentCover: v.pipe(
      v.string(),
      v.description(
        'Id of the image attachment of this card to use as its cover, or null for no cover',
      ),
    ),
    idBoard: v.pipe(v.string(), v.description('id of the board the card should be moved to')),
    idCardSource: v.pipe(v.string(), v.description('The id of the card to copy into a new card.')),
    idLabels: v.pipe(
      v.string(),
      v.description('A comma-separated list of objectIds, 24-character hex strings'),
    ),
    idList: v.pipe(v.string(), v.description('id of the list that the card should be added to')),
    idMembers: v.pipe(
      v.string(),
      v.description('A comma-separated list of objectIds, 24-character hex strings'),
    ),
    keepFromSource: v.pipe(
      v.string(),
      v.description('Properties of the card to copy over from the source.'),
    ),
    labels: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: blue, green, orange, purple, red or yellow'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
      ),
    ),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    subscribed: v.pipe(v.string(), v.description(' true or false')),
    urlSource: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type CardsSchema = v.InferOutput<typeof CardsSchema>

export const CardsActionsCommentsSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type CardsActionsCommentsSchema = v.InferOutput<typeof CardsActionsCommentsSchema>

export const CardsAttachmentsSchema = v.partial(
  v.object({
    file: v.pipe(v.string(), v.description('A file')),
    mimeType: v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
    url: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type CardsAttachmentsSchema = v.InferOutput<typeof CardsAttachmentsSchema>

export const CardsChecklistCheckItemSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type CardsChecklistCheckItemSchema = v.InferOutput<typeof CardsChecklistCheckItemSchema>

export const CardsChecklistCheckItemNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type CardsChecklistCheckItemNameSchema = v.InferOutput<
  typeof CardsChecklistCheckItemNameSchema
>

export const CardsChecklistCheckItemPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type CardsChecklistCheckItemPosSchema = v.InferOutput<
  typeof CardsChecklistCheckItemPosSchema
>

export const CardsChecklistCheckItemStateSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
  }),
)

export type CardsChecklistCheckItemStateSchema = v.InferOutput<
  typeof CardsChecklistCheckItemStateSchema
>

export const CardsChecklistIdChecklistCurrentCheckItemSchema = v.partial(
  v.object({
    idChecklist: v.pipe(v.string(), v.description('An id, or null')),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    state: v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
  }),
)

export type CardsChecklistIdChecklistCurrentCheckItemSchema = v.InferOutput<
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema
>

export const CardsChecklistsSchema = v.partial(
  v.object({
    idChecklistSource: v.pipe(
      v.string(),
      v.description('The id of the source checklist to copy into a new checklist.'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    value: v.pipe(
      v.string(),
      v.description('The id of the checklist to add to the card, or null to create a new one.'),
    ),
  }),
)

export type CardsChecklistsSchema = v.InferOutput<typeof CardsChecklistsSchema>

export const CardsClosedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type CardsClosedSchema = v.InferOutput<typeof CardsClosedSchema>

export const CardsDescSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type CardsDescSchema = v.InferOutput<typeof CardsDescSchema>

export const CardsDueSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('A date, or null')) }),
)

export type CardsDueSchema = v.InferOutput<typeof CardsDueSchema>

export const CardsIdAttachmentCoverSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'Id of the image attachment of this card to use as its cover, or null for no cover',
      ),
    ),
  }),
)

export type CardsIdAttachmentCoverSchema = v.InferOutput<typeof CardsIdAttachmentCoverSchema>

export const CardsIdBoardSchema = v.partial(
  v.object({
    idList: v.pipe(
      v.string(),
      v.description('id of the list that the card should be moved to on the new board'),
    ),
    value: v.pipe(v.string(), v.description('id of the board the card should be moved to')),
  }),
)

export type CardsIdBoardSchema = v.InferOutput<typeof CardsIdBoardSchema>

export const CardsIdLabelsSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('The id of the label to add')) }),
)

export type CardsIdLabelsSchema = v.InferOutput<typeof CardsIdLabelsSchema>

export const CardsIdListSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('id of the list the card should be moved to')),
  }),
)

export type CardsIdListSchema = v.InferOutput<typeof CardsIdListSchema>

export const CardsIdMembersSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('The id of the member to add to the card')) }),
)

export type CardsIdMembersSchema = v.InferOutput<typeof CardsIdMembersSchema>

export const CardsLabelsSchema = v.partial(
  v.object({
    color: v.pipe(v.string(), v.description('A valid label color or null')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    value: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: blue, green, orange, purple, red or yellow'),
    ),
  }),
)

export type CardsLabelsSchema = v.InferOutput<typeof CardsLabelsSchema>

export const CardsMembersVotedSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('The id of the member to vote &#39;yes&#39; on the card'),
    ),
  }),
)

export type CardsMembersVotedSchema = v.InferOutput<typeof CardsMembersVotedSchema>

export const CardsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type CardsNameSchema = v.InferOutput<typeof CardsNameSchema>

export const CardsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type CardsPosSchema = v.InferOutput<typeof CardsPosSchema>

export const CardsStickersSchema = v.partial(
  v.object({
    image: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    left: v.pipe(v.string(), v.description('undefined')),
    rotate: v.pipe(v.string(), v.description('undefined')),
    top: v.pipe(v.string(), v.description('undefined')),
    zIndex: v.pipe(v.string(), v.description('Valid Z values for stickers, must be an integer')),
  }),
)

export type CardsStickersSchema = v.InferOutput<typeof CardsStickersSchema>

export const CardsSubscribedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type CardsSubscribedSchema = v.InferOutput<typeof CardsSubscribedSchema>

export const ChecklistsSchema = v.partial(
  v.object({
    idBoard: v.pipe(
      v.string(),
      v.description('id of the board that the checklist should be added to'),
    ),
    idCard: v.pipe(
      v.string(),
      v.description('id of the card that the checklist should be added to'),
    ),
    idChecklistSource: v.pipe(
      v.string(),
      v.description('The id of the source checklist to copy into a new checklist.'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type ChecklistsSchema = v.InferOutput<typeof ChecklistsSchema>

export const ChecklistsCheckItemsSchema = v.partial(
  v.object({
    checked: v.pipe(v.string(), v.description(' true or false')),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type ChecklistsCheckItemsSchema = v.InferOutput<typeof ChecklistsCheckItemsSchema>

export const ChecklistsIdCardSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('The id of the card that the checklist is on')),
  }),
)

export type ChecklistsIdCardSchema = v.InferOutput<typeof ChecklistsIdCardSchema>

export const ChecklistsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ChecklistsNameSchema = v.InferOutput<typeof ChecklistsNameSchema>

export const ChecklistsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type ChecklistsPosSchema = v.InferOutput<typeof ChecklistsPosSchema>

export const LabelNamesBlueSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesBlueSchema = v.InferOutput<typeof LabelNamesBlueSchema>

export const LabelNamesGreenSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesGreenSchema = v.InferOutput<typeof LabelNamesGreenSchema>

export const LabelNamesOrangeSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesOrangeSchema = v.InferOutput<typeof LabelNamesOrangeSchema>

export const LabelNamesPurpleSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesPurpleSchema = v.InferOutput<typeof LabelNamesPurpleSchema>

export const LabelNamesRedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesRedSchema = v.InferOutput<typeof LabelNamesRedSchema>

export const LabelNamesYellowSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesYellowSchema = v.InferOutput<typeof LabelNamesYellowSchema>

export const LabelsSchema = v.partial(
  v.object({
    color: v.pipe(v.string(), v.description('A valid label color or null')),
    idBoard: v.pipe(v.string(), v.description('An id')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
  }),
)

export type LabelsSchema = v.InferOutput<typeof LabelsSchema>

export const LabelsColorSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('A valid label color or null')) }),
)

export type LabelsColorSchema = v.InferOutput<typeof LabelsColorSchema>

export const LabelsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelsNameSchema = v.InferOutput<typeof LabelsNameSchema>

export const ListsSchema = v.partial(
  v.object({
    closed: v.pipe(v.string(), v.description(' true or false')),
    idBoard: v.pipe(v.string(), v.description('id of the board that the list should be added to')),
    idListSource: v.pipe(v.string(), v.description('The id of the list to copy into a new list.')),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    subscribed: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type ListsSchema = v.InferOutput<typeof ListsSchema>

export const ListsCardsSchema = v.partial(
  v.object({
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    due: v.pipe(v.string(), v.description('A date, or null')),
    idMembers: v.pipe(
      v.string(),
      v.description('A comma-separated list of objectIds, 24-character hex strings'),
    ),
    labels: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: blue, green, orange, purple, red or yellow'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
  }),
)

export type ListsCardsSchema = v.InferOutput<typeof ListsCardsSchema>

export const ListsClosedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type ListsClosedSchema = v.InferOutput<typeof ListsClosedSchema>

export const ListsIdBoardSchema = v.partial(
  v.object({
    pos: v.pipe(v.string(), v.description('position of the list on the new board')),
    value: v.pipe(v.string(), v.description('id of the board the list should be moved to')),
  }),
)

export type ListsIdBoardSchema = v.InferOutput<typeof ListsIdBoardSchema>

export const ListsMoveAllCardsSchema = v.partial(
  v.object({
    idBoard: v.pipe(v.string(), v.description('id of the board that the cards should be moved to')),
  }),
)

export type ListsMoveAllCardsSchema = v.InferOutput<typeof ListsMoveAllCardsSchema>

export const ListsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ListsNameSchema = v.InferOutput<typeof ListsNameSchema>

export const ListsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type ListsPosSchema = v.InferOutput<typeof ListsPosSchema>

export const ListsSubscribedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type ListsSubscribedSchema = v.InferOutput<typeof ListsSubscribedSchema>

export const MembersSchema = v.partial(
  v.object({
    avatarSource: v.pipe(v.string(), v.description('One of: gravatar, none or upload')),
    bio: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    fullName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    initials: v.pipe(
      v.string(),
      v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
    ),
    'prefs/colorBlind': v.pipe(v.string(), v.description(' true or false')),
    'prefs/locale': v.pipe(v.string(), v.description('a string with a length from 0 to 255')),
    'prefs/minutesBetweenSummaries': v.pipe(v.string(), v.description('-1 (disabled), 1 or 60')),
    username: v.pipe(
      v.string(),
      v.description(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      ),
    ),
  }),
)

export type MembersSchema = v.InferOutput<typeof MembersSchema>

export const MembersAvatarSchema = v.partial(
  v.object({ file: v.pipe(v.string(), v.description('A file')) }),
)

export type MembersAvatarSchema = v.InferOutput<typeof MembersAvatarSchema>

export const MembersAvatarSourceSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: gravatar, none or upload')) }),
)

export type MembersAvatarSourceSchema = v.InferOutput<typeof MembersAvatarSourceSchema>

export const MembersBioSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type MembersBioSchema = v.InferOutput<typeof MembersBioSchema>

export const MembersBoardBackgroundsSchema = v.partial(
  v.object({
    brightness: v.pipe(v.string(), v.description('One of: dark, light or unknown')),
    file: v.pipe(v.string(), v.description('A file')),
    tile: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type MembersBoardBackgroundsSchema = v.InferOutput<typeof MembersBoardBackgroundsSchema>

export const MembersBoardStarsSchema = v.partial(
  v.object({
    idBoard: v.pipe(v.string(), v.description('The id of the board to star')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type MembersBoardStarsSchema = v.InferOutput<typeof MembersBoardStarsSchema>

export const MembersBoardStarsIdBoardSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('An id')) }),
)

export type MembersBoardStarsIdBoardSchema = v.InferOutput<typeof MembersBoardStarsIdBoardSchema>

export const MembersBoardStarsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type MembersBoardStarsPosSchema = v.InferOutput<typeof MembersBoardStarsPosSchema>

export const MembersCustomBoardBackgroundsSchema = v.partial(
  v.object({
    brightness: v.pipe(v.string(), v.description('One of: dark, light or unknown')),
    file: v.pipe(v.string(), v.description('A file')),
    tile: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type MembersCustomBoardBackgroundsSchema = v.InferOutput<
  typeof MembersCustomBoardBackgroundsSchema
>

export const MembersCustomEmojiSchema = v.partial(
  v.object({
    file: v.pipe(v.string(), v.description('A file')),
    name: v.pipe(v.string(), v.description('a string with a length from 2 to 64')),
  }),
)

export type MembersCustomEmojiSchema = v.InferOutput<typeof MembersCustomEmojiSchema>

export const MembersCustomStickersSchema = v.partial(
  v.object({ file: v.pipe(v.string(), v.description('A file')) }),
)

export type MembersCustomStickersSchema = v.InferOutput<typeof MembersCustomStickersSchema>

export const MembersFullNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
  }),
)

export type MembersFullNameSchema = v.InferOutput<typeof MembersFullNameSchema>

export const MembersInitialsSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
    ),
  }),
)

export type MembersInitialsSchema = v.InferOutput<typeof MembersInitialsSchema>

export const MembersOneTimeMessagesDismissedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('Type of message dismissed')) }),
)

export type MembersOneTimeMessagesDismissedSchema = v.InferOutput<
  typeof MembersOneTimeMessagesDismissedSchema
>

export const MembersSavedSearchesSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('A non-empty string with at least one non-space character'),
    ),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    query: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
  }),
)

export type MembersSavedSearchesSchema = v.InferOutput<typeof MembersSavedSearchesSchema>

export const MembersSavedSearchesNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A non-empty string with at least one non-space character'),
    ),
  }),
)

export type MembersSavedSearchesNameSchema = v.InferOutput<typeof MembersSavedSearchesNameSchema>

export const MembersSavedSearchesPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type MembersSavedSearchesPosSchema = v.InferOutput<typeof MembersSavedSearchesPosSchema>

export const MembersSavedSearchesQuerySchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type MembersSavedSearchesQuerySchema = v.InferOutput<typeof MembersSavedSearchesQuerySchema>

export const MembersUsernameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      ),
    ),
  }),
)

export type MembersUsernameSchema = v.InferOutput<typeof MembersUsernameSchema>

export const MyPrefsEmailPositionSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: bottom or top')) }),
)

export type MyPrefsEmailPositionSchema = v.InferOutput<typeof MyPrefsEmailPositionSchema>

export const MyPrefsIdEmailListSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('An id')) }),
)

export type MyPrefsIdEmailListSchema = v.InferOutput<typeof MyPrefsIdEmailListSchema>

export const MyPrefsShowListGuideSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowListGuideSchema = v.InferOutput<typeof MyPrefsShowListGuideSchema>

export const MyPrefsShowSidebarSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebarSchema = v.InferOutput<typeof MyPrefsShowSidebarSchema>

export const MyPrefsShowSidebarActivitySchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebarActivitySchema = v.InferOutput<
  typeof MyPrefsShowSidebarActivitySchema
>

export const MyPrefsShowSidebarBoardActionsSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebarBoardActionsSchema = v.InferOutput<
  typeof MyPrefsShowSidebarBoardActionsSchema
>

export const MyPrefsShowSidebarMembersSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebarMembersSchema = v.InferOutput<typeof MyPrefsShowSidebarMembersSchema>

export const NotificationsSchema = v.partial(
  v.object({ unread: v.pipe(v.string(), v.description(' true or false')) }),
)

export type NotificationsSchema = v.InferOutput<typeof NotificationsSchema>

export const NotificationsUnreadSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type NotificationsUnreadSchema = v.InferOutput<typeof NotificationsUnreadSchema>

export const OrganizationsSchema = v.partial(
  v.object({
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    displayName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'prefs/associatedDomain': v.pipe(
      v.string(),
      v.description('The google apps domain to link this org to.'),
    ),
    'prefs/boardVisibilityRestrict/org': v.pipe(
      v.string(),
      v.description('One of: admin, none or org'),
    ),
    'prefs/boardVisibilityRestrict/private': v.pipe(
      v.string(),
      v.description('One of: admin, none or org'),
    ),
    'prefs/boardVisibilityRestrict/public': v.pipe(
      v.string(),
      v.description('One of: admin, none or org'),
    ),
    'prefs/externalMembersDisabled': v.pipe(v.string(), v.description(' true or false')),
    'prefs/googleAppsVersion': v.pipe(v.string(), v.description('a number from 1 to 2')),
    'prefs/orgInviteRestrict': v.pipe(
      v.string(),
      v.description('An email address with optional expansion tokens'),
    ),
    'prefs/permissionLevel': v.pipe(v.string(), v.description('One of: private or public')),
    website: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type OrganizationsSchema = v.InferOutput<typeof OrganizationsSchema>

export const OrganizationsDescSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type OrganizationsDescSchema = v.InferOutput<typeof OrganizationsDescSchema>

export const OrganizationsDisplayNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
  }),
)

export type OrganizationsDisplayNameSchema = v.InferOutput<typeof OrganizationsDisplayNameSchema>

export const OrganizationsLogoSchema = v.partial(
  v.object({ file: v.pipe(v.string(), v.description('A file')) }),
)

export type OrganizationsLogoSchema = v.InferOutput<typeof OrganizationsLogoSchema>

export const OrganizationsMembersSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('An email address')),
    fullName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type OrganizationsMembersSchema = v.InferOutput<typeof OrganizationsMembersSchema>

export const OrganizationsMembersDeactivatedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type OrganizationsMembersDeactivatedSchema = v.InferOutput<
  typeof OrganizationsMembersDeactivatedSchema
>

export const OrganizationsMembershipsSchema = v.partial(
  v.object({
    member_fields: v.pipe(
      v.string(),
      v.description(
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      ),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type OrganizationsMembershipsSchema = v.InferOutput<typeof OrganizationsMembershipsSchema>

export const OrganizationsNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      ),
    ),
  }),
)

export type OrganizationsNameSchema = v.InferOutput<typeof OrganizationsNameSchema>

export const OrganizationsWebsiteSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type OrganizationsWebsiteSchema = v.InferOutput<typeof OrganizationsWebsiteSchema>

export const PrefsAssociatedDomainSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
  }),
)

export type PrefsAssociatedDomainSchema = v.InferOutput<typeof PrefsAssociatedDomainSchema>

export const PrefsBackgroundSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A standard background name, or the id of a custom background'),
    ),
  }),
)

export type PrefsBackgroundSchema = v.InferOutput<typeof PrefsBackgroundSchema>

export const PrefsBoardVisibilityRestrictSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: admin, none or org')) }),
)

export type PrefsBoardVisibilityRestrictSchema = v.InferOutput<
  typeof PrefsBoardVisibilityRestrictSchema
>

export const PrefsCalendarFeedEnabledSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsCalendarFeedEnabledSchema = v.InferOutput<typeof PrefsCalendarFeedEnabledSchema>

export const PrefsCardAgingSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: pirate or regular')) }),
)

export type PrefsCardAgingSchema = v.InferOutput<typeof PrefsCardAgingSchema>

export const PrefsCardCoversSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsCardCoversSchema = v.InferOutput<typeof PrefsCardCoversSchema>

export const PrefsColorBlindSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsColorBlindSchema = v.InferOutput<typeof PrefsColorBlindSchema>

export const PrefsCommentsSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
  }),
)

export type PrefsCommentsSchema = v.InferOutput<typeof PrefsCommentsSchema>

export const PrefsExternalMembersDisabledSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsExternalMembersDisabledSchema = v.InferOutput<
  typeof PrefsExternalMembersDisabledSchema
>

export const PrefsGoogleAppsVersionSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a number from 1 to 2')) }),
)

export type PrefsGoogleAppsVersionSchema = v.InferOutput<typeof PrefsGoogleAppsVersionSchema>

export const PrefsInvitationsSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: admins or members')) }),
)

export type PrefsInvitationsSchema = v.InferOutput<typeof PrefsInvitationsSchema>

export const PrefsLocaleSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 255')) }),
)

export type PrefsLocaleSchema = v.InferOutput<typeof PrefsLocaleSchema>

export const PrefsMinutesBetweenSummariesSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('-1 (disabled), 1 or 60')) }),
)

export type PrefsMinutesBetweenSummariesSchema = v.InferOutput<
  typeof PrefsMinutesBetweenSummariesSchema
>

export const PrefsOrgInviteRestrictSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
  }),
)

export type PrefsOrgInviteRestrictSchema = v.InferOutput<typeof PrefsOrgInviteRestrictSchema>

export const PrefsPermissionLevelSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: private or public')) }),
)

export type PrefsPermissionLevelSchema = v.InferOutput<typeof PrefsPermissionLevelSchema>

export const PrefsSelfJoinSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsSelfJoinSchema = v.InferOutput<typeof PrefsSelfJoinSchema>

export const PrefsVotingSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
  }),
)

export type PrefsVotingSchema = v.InferOutput<typeof PrefsVotingSchema>

export const SessionsSchema = v.partial(
  v.object({
    idBoard: v.pipe(
      v.string(),
      v.description(
        'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
      ),
    ),
    status: v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
  }),
)

export type SessionsSchema = v.InferOutput<typeof SessionsSchema>

export const SessionsStatusSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: active, disconnected or idle')) }),
)

export type SessionsStatusSchema = v.InferOutput<typeof SessionsStatusSchema>

export const TokensWebhooksSchema = v.partial(
  v.object({
    callbackURL: v.pipe(
      v.string(),
      v.description('A valid URL that is reachable with a HEAD request'),
    ),
    description: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    idModel: v.pipe(v.string(), v.description('id of the model to be monitored')),
  }),
)

export type TokensWebhooksSchema = v.InferOutput<typeof TokensWebhooksSchema>

export const WebhooksSchema = v.partial(
  v.object({
    active: v.pipe(v.string(), v.description(' true or false')),
    callbackURL: v.pipe(
      v.string(),
      v.description('A valid URL that is reachable with a HEAD request'),
    ),
    description: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    idModel: v.pipe(v.string(), v.description('id of the model that should be hooked')),
  }),
)

export type WebhooksSchema = v.InferOutput<typeof WebhooksSchema>

export const WebhooksActiveSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type WebhooksActiveSchema = v.InferOutput<typeof WebhooksActiveSchema>

export const WebhooksCallbackURLSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
  }),
)

export type WebhooksCallbackURLSchema = v.InferOutput<typeof WebhooksCallbackURLSchema>

export const WebhooksDescriptionSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type WebhooksDescriptionSchema = v.InferOutput<typeof WebhooksDescriptionSchema>

export const WebhooksIdModelSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('id of the model to be monitored')) }),
)

export type WebhooksIdModelSchema = v.InferOutput<typeof WebhooksIdModelSchema>
