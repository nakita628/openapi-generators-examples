import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddressSchema,
  AgeRangeTypeSchema,
  BatchCreateContactsResponseSchema,
  BatchGetContactGroupsResponseSchema,
  BatchUpdateContactsResponseSchema,
  BiographySchema,
  BirthdaySchema,
  BraggingRightsSchema,
  CalendarUrlSchema,
  ClientDataSchema,
  ContactGroupSchema,
  ContactToCreateSchema,
  CoverPhotoSchema,
  DeleteContactPhotoResponseSchema,
  EmailAddressSchema,
  EmptySchema,
  EventSchema,
  ExternalIdSchema,
  FileAsSchema,
  GenderSchema,
  GetPeopleResponseSchema,
  ImClientSchema,
  InterestSchema,
  ListConnectionsResponseSchema,
  ListContactGroupsResponseSchema,
  ListDirectoryPeopleResponseSchema,
  ListOtherContactsResponseSchema,
  LocaleSchema,
  LocationSchema,
  MembershipSchema,
  MiscKeywordSchema,
  ModifyContactGroupMembersResponseSchema,
  NameSchema,
  NicknameSchema,
  OccupationSchema,
  OrganizationSchema,
  PersonMetadataSchema,
  PersonSchema,
  PhoneNumberSchema,
  PhotoSchema,
  RelationSchema,
  RelationshipInterestSchema,
  RelationshipStatusSchema,
  ResidenceSchema,
  SearchDirectoryPeopleResponseSchema,
  SearchResponseSchema,
  SipAddressSchema,
  SkillSchema,
  TaglineSchema,
  UpdateContactPhotoResponseSchema,
  UrlSchema,
  UserDefinedSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ContactGroups: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          groupFields: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          syncToken: v.string(),
        }),
      ),
    )
    .output(ListContactGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContactGroups: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          contactGroup: v.pipe(
            ContactGroupSchema,
            v.description('Required. The contact group to create.'),
          ),
          readGroupFields: v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * metadata * name',
            ),
          ),
        }),
      ),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContactGroupsBatchGet: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          groupFields: v.string(),
          maxMembers: v.pipe(v.number(), v.integer()),
          resourceNames: v.array(v.string()),
        }),
      ),
    )
    .output(BatchGetContactGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContacts: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          readMask: v.string(),
          requestSyncToken: v.boolean(),
          sources: v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
          syncToken: v.string(),
        }),
      ),
    )
    .output(ListOtherContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContactsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          query: v.string(),
          readMask: v.string(),
        }),
      ),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchCreateContacts: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          contacts: v.pipe(
            v.array(ContactToCreateSchema),
            v.description(
              'Required. The contact to create. Allows up to 200 contacts in a single request.',
            ),
          ),
          readMask: v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields on each person are returned in the response. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
          sources: v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return in the post mutate read. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
        }),
      ),
    )
    .output(BatchCreateContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchDeleteContacts: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          resourceNames: v.pipe(
            v.array(v.string()),
            v.description(
              "Required. The resource names of the contact to delete. It's repeatable. Allows up to 500 resource names in a single request.",
            ),
          ),
        }),
      ),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleBatchGet: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          personFields: v.string(),
          'requestMask.includeField': v.string(),
          resourceNames: v.array(v.string()),
          sources: v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
        }),
      ),
    )
    .output(GetPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchUpdateContacts: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          contacts: v.pipe(
            v.record(v.string(), PersonSchema),
            v.description(
              'Required. A map of resource names to the person data to be updated. Allows up to 200 contacts in a single request.',
            ),
          ),
          readMask: v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields on each person are returned. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
          sources: v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
          updateMask: v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields on the person are updated. Multiple fields can be specified by separating them with commas. All specified fields will be replaced, or cleared if left empty for each person. Valid values are: * addresses * biographies * birthdays * calendarUrls * clientData * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * relations * sipAddresses * urls * userDefined',
            ),
          ),
        }),
      ),
    )
    .output(BatchUpdateContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleCreateContact: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          personFields: v.string(),
          sources: v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
          addresses: v.pipe(
            v.array(AddressSchema),
            v.description("The person's street addresses."),
          ),
          ageRange: v.pipe(
            v.picklist([
              'AGE_RANGE_UNSPECIFIED',
              'LESS_THAN_EIGHTEEN',
              'EIGHTEEN_TO_TWENTY',
              'TWENTY_ONE_OR_OLDER',
            ]),
            v.description(
              "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
          ageRanges: v.pipe(
            v.array(AgeRangeTypeSchema),
            v.description("Output only. The person's age ranges."),
            v.metadata({ readOnly: true }),
          ),
          biographies: v.pipe(
            v.array(BiographySchema),
            v.description(
              "The person's biographies. This field is a singleton for contact sources.",
            ),
          ),
          birthdays: v.pipe(
            v.array(BirthdaySchema),
            v.description("The person's birthdays. This field is a singleton for contact sources."),
          ),
          braggingRights: v.pipe(
            v.array(BraggingRightsSchema),
            v.description("**DEPRECATED**: No data will be returned The person's bragging rights."),
            v.metadata({ deprecated: true }),
          ),
          calendarUrls: v.pipe(
            v.array(CalendarUrlSchema),
            v.description("The person's calendar URLs."),
          ),
          clientData: v.pipe(v.array(ClientDataSchema), v.description("The person's client data.")),
          coverPhotos: v.pipe(
            v.array(CoverPhotoSchema),
            v.description("Output only. The person's cover photos."),
            v.metadata({ readOnly: true }),
          ),
          emailAddresses: v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
            ),
          ),
          etag: v.pipe(
            v.string(),
            v.description(
              'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
            ),
          ),
          events: v.pipe(v.array(EventSchema), v.description("The person's events.")),
          externalIds: v.pipe(
            v.array(ExternalIdSchema),
            v.description("The person's external IDs."),
          ),
          fileAses: v.pipe(v.array(FileAsSchema), v.description("The person's file-ases.")),
          genders: v.pipe(
            v.array(GenderSchema),
            v.description("The person's genders. This field is a singleton for contact sources."),
          ),
          imClients: v.pipe(
            v.array(ImClientSchema),
            v.description("The person's instant messaging clients."),
          ),
          interests: v.pipe(v.array(InterestSchema), v.description("The person's interests.")),
          locales: v.pipe(v.array(LocaleSchema), v.description("The person's locale preferences.")),
          locations: v.pipe(v.array(LocationSchema), v.description("The person's locations.")),
          memberships: v.pipe(
            v.array(MembershipSchema),
            v.description("The person's group memberships."),
          ),
          metadata: v.pipe(
            PersonMetadataSchema,
            v.description('Output only. Metadata about the person.'),
            v.metadata({ readOnly: true }),
          ),
          miscKeywords: v.pipe(
            v.array(MiscKeywordSchema),
            v.description("The person's miscellaneous keywords."),
          ),
          names: v.pipe(
            v.array(NameSchema),
            v.description("The person's names. This field is a singleton for contact sources."),
          ),
          nicknames: v.pipe(v.array(NicknameSchema), v.description("The person's nicknames.")),
          occupations: v.pipe(
            v.array(OccupationSchema),
            v.description("The person's occupations."),
          ),
          organizations: v.pipe(
            v.array(OrganizationSchema),
            v.description("The person's past or current organizations."),
          ),
          phoneNumbers: v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
            ),
          ),
          photos: v.pipe(
            v.array(PhotoSchema),
            v.description("Output only. The person's photos."),
            v.metadata({ readOnly: true }),
          ),
          relations: v.pipe(v.array(RelationSchema), v.description("The person's relations.")),
          relationshipInterests: v.pipe(
            v.array(RelationshipInterestSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
          relationshipStatuses: v.pipe(
            v.array(RelationshipStatusSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
          residences: v.pipe(
            v.array(ResidenceSchema),
            v.description(
              "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
            ),
            v.metadata({ deprecated: true }),
          ),
          resourceName: v.pipe(
            v.string(),
            v.description(
              'The resource name for the person, assigned by the server. An ASCII string in the form of `people/{person_id}`.',
            ),
          ),
          sipAddresses: v.pipe(
            v.array(SipAddressSchema),
            v.description("The person's SIP addresses."),
          ),
          skills: v.pipe(v.array(SkillSchema), v.description("The person's skills.")),
          taglines: v.pipe(
            v.array(TaglineSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
          urls: v.pipe(v.array(UrlSchema), v.description("The person's associated URLs.")),
          userDefined: v.pipe(
            v.array(UserDefinedSchema),
            v.description("The person's user defined data."),
          ),
        }),
      ),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleListDirectoryPeople: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          mergeSources: v.array(
            v.picklist([
              'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
            ]),
          ),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          readMask: v.string(),
          requestSyncToken: v.boolean(),
          sources: v.array(
            v.picklist([
              'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
            ]),
          ),
          syncToken: v.string(),
        }),
      ),
    )
    .output(ListDirectoryPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchContacts: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          query: v.string(),
          readMask: v.string(),
          sources: v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
        }),
      ),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchDirectoryPeople: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          mergeSources: v.array(
            v.picklist([
              'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
            ]),
          ),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          query: v.string(),
          readMask: v.string(),
          sources: v.array(
            v.picklist([
              'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
            ]),
          ),
        }),
      ),
    )
    .output(SearchDirectoryPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        personFields: v.optional(v.string()),
        'requestMask.includeField': v.optional(v.string()),
        sources: v.optional(
          v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
        ),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ResourceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        contactGroup: v.optional(
          v.pipe(ContactGroupSchema, v.description('Required. The contact group to update.')),
        ),
        readGroupFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * memberCount * metadata * name',
            ),
          ),
        ),
        updateGroupFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the group are updated. Multiple fields can be specified by separating them with commas. Defaults to `name` if not set or set to empty. Updated fields are replaced. Valid values are: * clientData * name',
            ),
          ),
        ),
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        deleteContacts: v.optional(v.boolean()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceNameConnections: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        personFields: v.optional(v.string()),
        'requestMask.includeField': v.optional(v.string()),
        requestSyncToken: v.optional(v.boolean()),
        sortOrder: v.optional(
          v.picklist([
            'LAST_MODIFIED_ASCENDING',
            'LAST_MODIFIED_DESCENDING',
            'FIRST_NAME_ASCENDING',
            'LAST_NAME_ASCENDING',
          ]),
        ),
        sources: v.optional(
          v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
        ),
        syncToken: v.optional(v.string()),
      }),
    )
    .output(ListConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameMembersModify: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        resourceNamesToAdd: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. The resource names of the contact people to add in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
            ),
          ),
        ),
        resourceNamesToRemove: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. The resource names of the contact people to remove in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
            ),
          ),
        ),
      }),
    )
    .output(ModifyContactGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameCopyOtherContactToMyContactsGroup: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        copyMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A field mask to restrict which fields are copied into the new contact. Valid values are: * emailAddresses * names * phoneNumbers',
            ),
          ),
        ),
        readMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to the copy mask with metadata and membership fields if not set. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
        ),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContact: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContactPhoto: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        personFields: v.optional(v.string()),
        sources: v.optional(
          v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
        ),
      }),
    )
    .output(DeleteContactPhotoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContact: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        personFields: v.optional(v.string()),
        sources: v.optional(
          v.array(
            v.picklist([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          ),
        ),
        updatePersonFields: v.optional(v.string()),
        addresses: v.optional(
          v.pipe(v.array(AddressSchema), v.description("The person's street addresses.")),
        ),
        ageRange: v.optional(
          v.pipe(
            v.picklist([
              'AGE_RANGE_UNSPECIFIED',
              'LESS_THAN_EIGHTEEN',
              'EIGHTEEN_TO_TWENTY',
              'TWENTY_ONE_OR_OLDER',
            ]),
            v.description(
              "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        ageRanges: v.optional(
          v.pipe(
            v.array(AgeRangeTypeSchema),
            v.description("Output only. The person's age ranges."),
            v.metadata({ readOnly: true }),
          ),
        ),
        biographies: v.optional(
          v.pipe(
            v.array(BiographySchema),
            v.description(
              "The person's biographies. This field is a singleton for contact sources.",
            ),
          ),
        ),
        birthdays: v.optional(
          v.pipe(
            v.array(BirthdaySchema),
            v.description("The person's birthdays. This field is a singleton for contact sources."),
          ),
        ),
        braggingRights: v.optional(
          v.pipe(
            v.array(BraggingRightsSchema),
            v.description("**DEPRECATED**: No data will be returned The person's bragging rights."),
            v.metadata({ deprecated: true }),
          ),
        ),
        calendarUrls: v.optional(
          v.pipe(v.array(CalendarUrlSchema), v.description("The person's calendar URLs.")),
        ),
        clientData: v.optional(
          v.pipe(v.array(ClientDataSchema), v.description("The person's client data.")),
        ),
        coverPhotos: v.optional(
          v.pipe(
            v.array(CoverPhotoSchema),
            v.description("Output only. The person's cover photos."),
            v.metadata({ readOnly: true }),
          ),
        ),
        emailAddresses: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
            ),
          ),
        ),
        events: v.optional(v.pipe(v.array(EventSchema), v.description("The person's events."))),
        externalIds: v.optional(
          v.pipe(v.array(ExternalIdSchema), v.description("The person's external IDs.")),
        ),
        fileAses: v.optional(
          v.pipe(v.array(FileAsSchema), v.description("The person's file-ases.")),
        ),
        genders: v.optional(
          v.pipe(
            v.array(GenderSchema),
            v.description("The person's genders. This field is a singleton for contact sources."),
          ),
        ),
        imClients: v.optional(
          v.pipe(v.array(ImClientSchema), v.description("The person's instant messaging clients.")),
        ),
        interests: v.optional(
          v.pipe(v.array(InterestSchema), v.description("The person's interests.")),
        ),
        locales: v.optional(
          v.pipe(v.array(LocaleSchema), v.description("The person's locale preferences.")),
        ),
        locations: v.optional(
          v.pipe(v.array(LocationSchema), v.description("The person's locations.")),
        ),
        memberships: v.optional(
          v.pipe(v.array(MembershipSchema), v.description("The person's group memberships.")),
        ),
        metadata: v.optional(
          v.pipe(
            PersonMetadataSchema,
            v.description('Output only. Metadata about the person.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        miscKeywords: v.optional(
          v.pipe(v.array(MiscKeywordSchema), v.description("The person's miscellaneous keywords.")),
        ),
        names: v.optional(
          v.pipe(
            v.array(NameSchema),
            v.description("The person's names. This field is a singleton for contact sources."),
          ),
        ),
        nicknames: v.optional(
          v.pipe(v.array(NicknameSchema), v.description("The person's nicknames.")),
        ),
        occupations: v.optional(
          v.pipe(v.array(OccupationSchema), v.description("The person's occupations.")),
        ),
        organizations: v.optional(
          v.pipe(
            v.array(OrganizationSchema),
            v.description("The person's past or current organizations."),
          ),
        ),
        phoneNumbers: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
            ),
          ),
        ),
        photos: v.optional(
          v.pipe(
            v.array(PhotoSchema),
            v.description("Output only. The person's photos."),
            v.metadata({ readOnly: true }),
          ),
        ),
        relations: v.optional(
          v.pipe(v.array(RelationSchema), v.description("The person's relations.")),
        ),
        relationshipInterests: v.optional(
          v.pipe(
            v.array(RelationshipInterestSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        relationshipStatuses: v.optional(
          v.pipe(
            v.array(RelationshipStatusSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        residences: v.optional(
          v.pipe(
            v.array(ResidenceSchema),
            v.description(
              "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        sipAddresses: v.optional(
          v.pipe(v.array(SipAddressSchema), v.description("The person's SIP addresses.")),
        ),
        skills: v.optional(v.pipe(v.array(SkillSchema), v.description("The person's skills."))),
        taglines: v.optional(
          v.pipe(
            v.array(TaglineSchema),
            v.description(
              "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        urls: v.optional(
          v.pipe(v.array(UrlSchema), v.description("The person's associated URLs.")),
        ),
        userDefined: v.optional(
          v.pipe(v.array(UserDefinedSchema), v.description("The person's user defined data.")),
        ),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContactPhoto: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
        personFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to empty if not set, which will skip the post mutate get. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            ),
          ),
        ),
        photoBytes: v.optional(v.pipe(v.string(), v.description('Required. Raw photo bytes'))),
        sources: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
            v.description(
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateContactPhotoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
