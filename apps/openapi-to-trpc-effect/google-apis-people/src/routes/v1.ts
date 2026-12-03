import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupFields: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          syncToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContactGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContactGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          contactGroup: Schema.optionalKey(
            ContactGroupSchema.annotate({ description: 'Required. The contact group to create.' }),
          ),
          readGroupFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * metadata * name',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContactGroupsBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupFields: Schema.optionalKey(Schema.String),
          maxMembers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resourceNames: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetContactGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          readMask: Schema.optionalKey(Schema.String),
          requestSyncToken: Schema.optionalKey(Schema.Boolean),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
          syncToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOtherContactsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContactsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(Schema.String),
          readMask: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchCreateContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          contacts: Schema.optionalKey(
            Schema.Array(ContactToCreateSchema).annotate({
              description:
                'Required. The contact to create. Allows up to 200 contacts in a single request.',
            }),
          ),
          readMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A field mask to restrict which fields on each person are returned in the response. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ).annotate({
              description:
                'Optional. A mask of what source types to return in the post mutate read. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreateContactsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchDeleteContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Required. The resource names of the contact to delete. It's repeatable. Allows up to 500 resource names in a single request.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          personFields: Schema.optionalKey(Schema.String),
          'requestMask.includeField': Schema.optionalKey(Schema.String),
          resourceNames: Schema.optionalKey(Schema.Array(Schema.String)),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPeopleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchUpdateContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          contacts: Schema.optionalKey(
            Schema.Record(Schema.String, PersonSchema).annotate({
              description:
                'Required. A map of resource names to the person data to be updated. Allows up to 200 contacts in a single request.',
            }),
          ),
          readMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A field mask to restrict which fields on each person are returned. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ).annotate({
              description:
                'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A field mask to restrict which fields on the person are updated. Multiple fields can be specified by separating them with commas. All specified fields will be replaced, or cleared if left empty for each person. Valid values are: * addresses * biographies * birthdays * calendarUrls * clientData * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * relations * sipAddresses * urls * userDefined',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateContactsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleCreateContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          personFields: Schema.optionalKey(Schema.String),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
          addresses: Schema.optionalKey(
            Schema.Array(AddressSchema).annotate({ description: "The person's street addresses." }),
          ),
          ageRange: Schema.optionalKey(
            Schema.Literals([
              'AGE_RANGE_UNSPECIFIED',
              'LESS_THAN_EIGHTEEN',
              'EIGHTEEN_TO_TWENTY',
              'TWENTY_ONE_OR_OLDER',
            ]).annotate({
              description:
                "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          ageRanges: Schema.optionalKey(
            Schema.Array(AgeRangeTypeSchema).annotate({
              description: "Output only. The person's age ranges.",
              readOnly: true,
            }),
          ),
          biographies: Schema.optionalKey(
            Schema.Array(BiographySchema).annotate({
              description:
                "The person's biographies. This field is a singleton for contact sources.",
            }),
          ),
          birthdays: Schema.optionalKey(
            Schema.Array(BirthdaySchema).annotate({
              description: "The person's birthdays. This field is a singleton for contact sources.",
            }),
          ),
          braggingRights: Schema.optionalKey(
            Schema.Array(BraggingRightsSchema).annotate({
              description: "**DEPRECATED**: No data will be returned The person's bragging rights.",
              jsonSchemaDeprecated: true,
            }),
          ),
          calendarUrls: Schema.optionalKey(
            Schema.Array(CalendarUrlSchema).annotate({
              description: "The person's calendar URLs.",
            }),
          ),
          clientData: Schema.optionalKey(
            Schema.Array(ClientDataSchema).annotate({ description: "The person's client data." }),
          ),
          coverPhotos: Schema.optionalKey(
            Schema.Array(CoverPhotoSchema).annotate({
              description: "Output only. The person's cover photos.",
              readOnly: true,
            }),
          ),
          emailAddresses: Schema.optionalKey(
            Schema.Array(EmailAddressSchema).annotate({
              description:
                "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(EventSchema).annotate({ description: "The person's events." }),
          ),
          externalIds: Schema.optionalKey(
            Schema.Array(ExternalIdSchema).annotate({ description: "The person's external IDs." }),
          ),
          fileAses: Schema.optionalKey(
            Schema.Array(FileAsSchema).annotate({ description: "The person's file-ases." }),
          ),
          genders: Schema.optionalKey(
            Schema.Array(GenderSchema).annotate({
              description: "The person's genders. This field is a singleton for contact sources.",
            }),
          ),
          imClients: Schema.optionalKey(
            Schema.Array(ImClientSchema).annotate({
              description: "The person's instant messaging clients.",
            }),
          ),
          interests: Schema.optionalKey(
            Schema.Array(InterestSchema).annotate({ description: "The person's interests." }),
          ),
          locales: Schema.optionalKey(
            Schema.Array(LocaleSchema).annotate({
              description: "The person's locale preferences.",
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LocationSchema).annotate({ description: "The person's locations." }),
          ),
          memberships: Schema.optionalKey(
            Schema.Array(MembershipSchema).annotate({
              description: "The person's group memberships.",
            }),
          ),
          metadata: Schema.optionalKey(
            PersonMetadataSchema.annotate({
              description: 'Output only. Metadata about the person.',
              readOnly: true,
            }),
          ),
          miscKeywords: Schema.optionalKey(
            Schema.Array(MiscKeywordSchema).annotate({
              description: "The person's miscellaneous keywords.",
            }),
          ),
          names: Schema.optionalKey(
            Schema.Array(NameSchema).annotate({
              description: "The person's names. This field is a singleton for contact sources.",
            }),
          ),
          nicknames: Schema.optionalKey(
            Schema.Array(NicknameSchema).annotate({ description: "The person's nicknames." }),
          ),
          occupations: Schema.optionalKey(
            Schema.Array(OccupationSchema).annotate({ description: "The person's occupations." }),
          ),
          organizations: Schema.optionalKey(
            Schema.Array(OrganizationSchema).annotate({
              description: "The person's past or current organizations.",
            }),
          ),
          phoneNumbers: Schema.optionalKey(
            Schema.Array(PhoneNumberSchema).annotate({
              description:
                "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
            }),
          ),
          photos: Schema.optionalKey(
            Schema.Array(PhotoSchema).annotate({
              description: "Output only. The person's photos.",
              readOnly: true,
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(RelationSchema).annotate({ description: "The person's relations." }),
          ),
          relationshipInterests: Schema.optionalKey(
            Schema.Array(RelationshipInterestSchema).annotate({
              description:
                "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          relationshipStatuses: Schema.optionalKey(
            Schema.Array(RelationshipStatusSchema).annotate({
              description:
                "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          residences: Schema.optionalKey(
            Schema.Array(ResidenceSchema).annotate({
              description:
                "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
              jsonSchemaDeprecated: true,
            }),
          ),
          resourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The resource name for the person, assigned by the server. An ASCII string in the form of `people/{person_id}`.',
            }),
          ),
          sipAddresses: Schema.optionalKey(
            Schema.Array(SipAddressSchema).annotate({ description: "The person's SIP addresses." }),
          ),
          skills: Schema.optionalKey(
            Schema.Array(SkillSchema).annotate({ description: "The person's skills." }),
          ),
          taglines: Schema.optionalKey(
            Schema.Array(TaglineSchema).annotate({
              description:
                "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          urls: Schema.optionalKey(
            Schema.Array(UrlSchema).annotate({ description: "The person's associated URLs." }),
          ),
          userDefined: Schema.optionalKey(
            Schema.Array(UserDefinedSchema).annotate({
              description: "The person's user defined data.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleListDirectoryPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          mergeSources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
              ]),
            ),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          readMask: Schema.optionalKey(Schema.String),
          requestSyncToken: Schema.optionalKey(Schema.Boolean),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
              ]),
            ),
          ),
          syncToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDirectoryPeopleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(Schema.String),
          readMask: Schema.optionalKey(Schema.String),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchDirectoryPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          mergeSources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
              ]),
            ),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          readMask: Schema.optionalKey(Schema.String),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
                'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchDirectoryPeopleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          personFields: Schema.optionalKey(Schema.String),
          'requestMask.includeField': Schema.optionalKey(Schema.String),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ResourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          contactGroup: Schema.optionalKey(
            ContactGroupSchema.annotate({ description: 'Required. The contact group to update.' }),
          ),
          readGroupFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * memberCount * metadata * name',
            }),
          ),
          updateGroupFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A field mask to restrict which fields on the group are updated. Multiple fields can be specified by separating them with commas. Defaults to `name` if not set or set to empty. Updated fields are replaced. Valid values are: * clientData * name',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          deleteContacts: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceNameConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          personFields: Schema.optionalKey(Schema.String),
          'requestMask.includeField': Schema.optionalKey(Schema.String),
          requestSyncToken: Schema.optionalKey(Schema.Boolean),
          sortOrder: Schema.optionalKey(
            Schema.Literals([
              'LAST_MODIFIED_ASCENDING',
              'LAST_MODIFIED_DESCENDING',
              'FIRST_NAME_ASCENDING',
              'LAST_NAME_ASCENDING',
            ]),
          ),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
          syncToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConnectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameMembersModify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          resourceNamesToAdd: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional. The resource names of the contact people to add in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
            }),
          ),
          resourceNamesToRemove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional. The resource names of the contact people to remove in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModifyContactGroupMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameCopyOtherContactToMyContactsGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          copyMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A field mask to restrict which fields are copied into the new contact. Valid values are: * emailAddresses * names * phoneNumbers',
            }),
          ),
          readMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to the copy mask with metadata and membership fields if not set. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ).annotate({
              description:
                'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContactPhoto: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          personFields: Schema.optionalKey(Schema.String),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteContactPhotoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          personFields: Schema.optionalKey(Schema.String),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ),
          ),
          updatePersonFields: Schema.optionalKey(Schema.String),
          addresses: Schema.optionalKey(
            Schema.Array(AddressSchema).annotate({ description: "The person's street addresses." }),
          ),
          ageRange: Schema.optionalKey(
            Schema.Literals([
              'AGE_RANGE_UNSPECIFIED',
              'LESS_THAN_EIGHTEEN',
              'EIGHTEEN_TO_TWENTY',
              'TWENTY_ONE_OR_OLDER',
            ]).annotate({
              description:
                "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          ageRanges: Schema.optionalKey(
            Schema.Array(AgeRangeTypeSchema).annotate({
              description: "Output only. The person's age ranges.",
              readOnly: true,
            }),
          ),
          biographies: Schema.optionalKey(
            Schema.Array(BiographySchema).annotate({
              description:
                "The person's biographies. This field is a singleton for contact sources.",
            }),
          ),
          birthdays: Schema.optionalKey(
            Schema.Array(BirthdaySchema).annotate({
              description: "The person's birthdays. This field is a singleton for contact sources.",
            }),
          ),
          braggingRights: Schema.optionalKey(
            Schema.Array(BraggingRightsSchema).annotate({
              description: "**DEPRECATED**: No data will be returned The person's bragging rights.",
              jsonSchemaDeprecated: true,
            }),
          ),
          calendarUrls: Schema.optionalKey(
            Schema.Array(CalendarUrlSchema).annotate({
              description: "The person's calendar URLs.",
            }),
          ),
          clientData: Schema.optionalKey(
            Schema.Array(ClientDataSchema).annotate({ description: "The person's client data." }),
          ),
          coverPhotos: Schema.optionalKey(
            Schema.Array(CoverPhotoSchema).annotate({
              description: "Output only. The person's cover photos.",
              readOnly: true,
            }),
          ),
          emailAddresses: Schema.optionalKey(
            Schema.Array(EmailAddressSchema).annotate({
              description:
                "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(EventSchema).annotate({ description: "The person's events." }),
          ),
          externalIds: Schema.optionalKey(
            Schema.Array(ExternalIdSchema).annotate({ description: "The person's external IDs." }),
          ),
          fileAses: Schema.optionalKey(
            Schema.Array(FileAsSchema).annotate({ description: "The person's file-ases." }),
          ),
          genders: Schema.optionalKey(
            Schema.Array(GenderSchema).annotate({
              description: "The person's genders. This field is a singleton for contact sources.",
            }),
          ),
          imClients: Schema.optionalKey(
            Schema.Array(ImClientSchema).annotate({
              description: "The person's instant messaging clients.",
            }),
          ),
          interests: Schema.optionalKey(
            Schema.Array(InterestSchema).annotate({ description: "The person's interests." }),
          ),
          locales: Schema.optionalKey(
            Schema.Array(LocaleSchema).annotate({
              description: "The person's locale preferences.",
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LocationSchema).annotate({ description: "The person's locations." }),
          ),
          memberships: Schema.optionalKey(
            Schema.Array(MembershipSchema).annotate({
              description: "The person's group memberships.",
            }),
          ),
          metadata: Schema.optionalKey(
            PersonMetadataSchema.annotate({
              description: 'Output only. Metadata about the person.',
              readOnly: true,
            }),
          ),
          miscKeywords: Schema.optionalKey(
            Schema.Array(MiscKeywordSchema).annotate({
              description: "The person's miscellaneous keywords.",
            }),
          ),
          names: Schema.optionalKey(
            Schema.Array(NameSchema).annotate({
              description: "The person's names. This field is a singleton for contact sources.",
            }),
          ),
          nicknames: Schema.optionalKey(
            Schema.Array(NicknameSchema).annotate({ description: "The person's nicknames." }),
          ),
          occupations: Schema.optionalKey(
            Schema.Array(OccupationSchema).annotate({ description: "The person's occupations." }),
          ),
          organizations: Schema.optionalKey(
            Schema.Array(OrganizationSchema).annotate({
              description: "The person's past or current organizations.",
            }),
          ),
          phoneNumbers: Schema.optionalKey(
            Schema.Array(PhoneNumberSchema).annotate({
              description:
                "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
            }),
          ),
          photos: Schema.optionalKey(
            Schema.Array(PhotoSchema).annotate({
              description: "Output only. The person's photos.",
              readOnly: true,
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(RelationSchema).annotate({ description: "The person's relations." }),
          ),
          relationshipInterests: Schema.optionalKey(
            Schema.Array(RelationshipInterestSchema).annotate({
              description:
                "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          relationshipStatuses: Schema.optionalKey(
            Schema.Array(RelationshipStatusSchema).annotate({
              description:
                "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          residences: Schema.optionalKey(
            Schema.Array(ResidenceSchema).annotate({
              description:
                "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
              jsonSchemaDeprecated: true,
            }),
          ),
          sipAddresses: Schema.optionalKey(
            Schema.Array(SipAddressSchema).annotate({ description: "The person's SIP addresses." }),
          ),
          skills: Schema.optionalKey(
            Schema.Array(SkillSchema).annotate({ description: "The person's skills." }),
          ),
          taglines: Schema.optionalKey(
            Schema.Array(TaglineSchema).annotate({
              description:
                "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          urls: Schema.optionalKey(
            Schema.Array(UrlSchema).annotate({ description: "The person's associated URLs." }),
          ),
          userDefined: Schema.optionalKey(
            Schema.Array(UserDefinedSchema).annotate({
              description: "The person's user defined data.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContactPhoto: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
          personFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to empty if not set, which will skip the post mutate get. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
            }),
          ),
          photoBytes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Raw photo bytes' }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'READ_SOURCE_TYPE_UNSPECIFIED',
                'READ_SOURCE_TYPE_PROFILE',
                'READ_SOURCE_TYPE_CONTACT',
                'READ_SOURCE_TYPE_DOMAIN_CONTACT',
              ]),
            ).annotate({
              description:
                'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateContactPhotoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
