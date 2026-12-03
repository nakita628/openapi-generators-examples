import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupFields: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContactGroups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contactGroup: ContactGroupSchema.meta({
          description: 'Required. The contact group to create.',
        }).exactOptional(),
        readGroupFields: z
          .string()
          .meta({
            description:
              'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * metadata * name',
          })
          .exactOptional(),
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContactGroupsBatchGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupFields: z.string().exactOptional(),
        maxMembers: z.int().exactOptional(),
        resourceNames: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BatchGetContactGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContacts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        requestSyncToken: z.boolean().exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    )
    .output(ListOtherContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OtherContactsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        query: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchCreateContacts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contacts: z
          .array(ContactToCreateSchema)
          .meta({
            description:
              'Required. The contact to create. Allows up to 200 contacts in a single request.',
          })
          .exactOptional(),
        readMask: z
          .string()
          .meta({
            description:
              'Required. A field mask to restrict which fields on each person are returned in the response. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
          })
          .exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .meta({
            description:
              'Optional. A mask of what source types to return in the post mutate read. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          })
          .exactOptional(),
      }),
    )
    .output(BatchCreateContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchDeleteContacts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceNames: z
          .array(z.string())
          .meta({
            description:
              "Required. The resource names of the contact to delete. It's repeatable. Allows up to 500 resource names in a single request.",
          })
          .exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleBatchGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        'requestMask.includeField': z.string().exactOptional(),
        resourceNames: z.array(z.string()).exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(GetPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleBatchUpdateContacts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contacts: z
          .record(z.string(), PersonSchema)
          .meta({
            description:
              'Required. A map of resource names to the person data to be updated. Allows up to 200 contacts in a single request.',
          })
          .exactOptional(),
        readMask: z
          .string()
          .meta({
            description:
              'Required. A field mask to restrict which fields on each person are returned. Multiple fields can be specified by separating them with commas. If read mask is left empty, the post-mutate-get is skipped and no data will be returned in the response. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
          })
          .exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .meta({
            description:
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          })
          .exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'Required. A field mask to restrict which fields on the person are updated. Multiple fields can be specified by separating them with commas. All specified fields will be replaced, or cleared if left empty for each person. Valid values are: * addresses * biographies * birthdays * calendarUrls * clientData * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * relations * sipAddresses * urls * userDefined',
          })
          .exactOptional(),
      }),
    )
    .output(BatchUpdateContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PeopleCreateContact: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
        addresses: z
          .array(AddressSchema)
          .meta({ description: "The person's street addresses." })
          .exactOptional(),
        ageRange: z
          .enum([
            'AGE_RANGE_UNSPECIFIED',
            'LESS_THAN_EIGHTEEN',
            'EIGHTEEN_TO_TWENTY',
            'TWENTY_ONE_OR_OLDER',
          ])
          .meta({
            description:
              "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        ageRanges: z
          .array(AgeRangeTypeSchema)
          .meta({ description: "Output only. The person's age ranges.", readOnly: true })
          .exactOptional(),
        biographies: z
          .array(BiographySchema)
          .meta({
            description: "The person's biographies. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        birthdays: z
          .array(BirthdaySchema)
          .meta({
            description: "The person's birthdays. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        braggingRights: z
          .array(BraggingRightsSchema)
          .meta({
            description: "**DEPRECATED**: No data will be returned The person's bragging rights.",
            deprecated: true,
          })
          .exactOptional(),
        calendarUrls: z
          .array(CalendarUrlSchema)
          .meta({ description: "The person's calendar URLs." })
          .exactOptional(),
        clientData: z
          .array(ClientDataSchema)
          .meta({ description: "The person's client data." })
          .exactOptional(),
        coverPhotos: z
          .array(CoverPhotoSchema)
          .meta({ description: "Output only. The person's cover photos.", readOnly: true })
          .exactOptional(),
        emailAddresses: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
          })
          .exactOptional(),
        events: z.array(EventSchema).meta({ description: "The person's events." }).exactOptional(),
        externalIds: z
          .array(ExternalIdSchema)
          .meta({ description: "The person's external IDs." })
          .exactOptional(),
        fileAses: z
          .array(FileAsSchema)
          .meta({ description: "The person's file-ases." })
          .exactOptional(),
        genders: z
          .array(GenderSchema)
          .meta({
            description: "The person's genders. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        imClients: z
          .array(ImClientSchema)
          .meta({ description: "The person's instant messaging clients." })
          .exactOptional(),
        interests: z
          .array(InterestSchema)
          .meta({ description: "The person's interests." })
          .exactOptional(),
        locales: z
          .array(LocaleSchema)
          .meta({ description: "The person's locale preferences." })
          .exactOptional(),
        locations: z
          .array(LocationSchema)
          .meta({ description: "The person's locations." })
          .exactOptional(),
        memberships: z
          .array(MembershipSchema)
          .meta({ description: "The person's group memberships." })
          .exactOptional(),
        metadata: PersonMetadataSchema.meta({
          description: 'Output only. Metadata about the person.',
          readOnly: true,
        }).exactOptional(),
        miscKeywords: z
          .array(MiscKeywordSchema)
          .meta({ description: "The person's miscellaneous keywords." })
          .exactOptional(),
        names: z
          .array(NameSchema)
          .meta({
            description: "The person's names. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        nicknames: z
          .array(NicknameSchema)
          .meta({ description: "The person's nicknames." })
          .exactOptional(),
        occupations: z
          .array(OccupationSchema)
          .meta({ description: "The person's occupations." })
          .exactOptional(),
        organizations: z
          .array(OrganizationSchema)
          .meta({ description: "The person's past or current organizations." })
          .exactOptional(),
        phoneNumbers: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
          })
          .exactOptional(),
        photos: z
          .array(PhotoSchema)
          .meta({ description: "Output only. The person's photos.", readOnly: true })
          .exactOptional(),
        relations: z
          .array(RelationSchema)
          .meta({ description: "The person's relations." })
          .exactOptional(),
        relationshipInterests: z
          .array(RelationshipInterestSchema)
          .meta({
            description:
              "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        relationshipStatuses: z
          .array(RelationshipStatusSchema)
          .meta({
            description:
              "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        residences: z
          .array(ResidenceSchema)
          .meta({
            description:
              "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
            deprecated: true,
          })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description:
              'The resource name for the person, assigned by the server. An ASCII string in the form of `people/{person_id}`.',
          })
          .exactOptional(),
        sipAddresses: z
          .array(SipAddressSchema)
          .meta({ description: "The person's SIP addresses." })
          .exactOptional(),
        skills: z.array(SkillSchema).meta({ description: "The person's skills." }).exactOptional(),
        taglines: z
          .array(TaglineSchema)
          .meta({
            description:
              "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        urls: z
          .array(UrlSchema)
          .meta({ description: "The person's associated URLs." })
          .exactOptional(),
        userDefined: z
          .array(UserDefinedSchema)
          .meta({ description: "The person's user defined data." })
          .exactOptional(),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleListDirectoryPeople: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        mergeSources: z
          .array(
            z.enum([
              'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
            ]),
          )
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        requestSyncToken: z.boolean().exactOptional(),
        sources: z
          .array(
            z.enum([
              'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
            ]),
          )
          .exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    )
    .output(ListDirectoryPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchContacts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        query: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PeopleSearchDirectoryPeople: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        mergeSources: z
          .array(
            z.enum([
              'DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_MERGE_SOURCE_TYPE_CONTACT',
            ]),
          )
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        sources: z
          .array(
            z.enum([
              'DIRECTORY_SOURCE_TYPE_UNSPECIFIED',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT',
              'DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(SearchDirectoryPeopleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        personFields: z.string().exactOptional(),
        'requestMask.includeField': z.string().exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ResourceName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        contactGroup: ContactGroupSchema.meta({
          description: 'Required. The contact group to update.',
        }).exactOptional(),
        readGroupFields: z
          .string()
          .meta({
            description:
              'Optional. A field mask to restrict which fields on the group are returned. Defaults to `metadata`, `groupType`, and `name` if not set or set to empty. Valid fields are: * clientData * groupType * memberCount * metadata * name',
          })
          .exactOptional(),
        updateGroupFields: z
          .string()
          .meta({
            description:
              'Optional. A field mask to restrict which fields on the group are updated. Multiple fields can be specified by separating them with commas. Defaults to `name` if not set or set to empty. Updated fields are replaced. Valid values are: * clientData * name',
          })
          .exactOptional(),
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        deleteContacts: z.boolean().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceNameConnections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        personFields: z.string().exactOptional(),
        'requestMask.includeField': z.string().exactOptional(),
        requestSyncToken: z.boolean().exactOptional(),
        sortOrder: z
          .enum([
            'LAST_MODIFIED_ASCENDING',
            'LAST_MODIFIED_DESCENDING',
            'FIRST_NAME_ASCENDING',
            'LAST_NAME_ASCENDING',
          ])
          .exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameMembersModify: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        resourceNamesToAdd: z
          .array(z.string())
          .meta({
            description:
              'Optional. The resource names of the contact people to add in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
          })
          .exactOptional(),
        resourceNamesToRemove: z
          .array(z.string())
          .meta({
            description:
              'Optional. The resource names of the contact people to remove in the form of `people/{person_id}`. The total number of resource names in `resource_names_to_add` and `resource_names_to_remove` must be less than or equal to 1000.',
          })
          .exactOptional(),
      }),
    )
    .output(ModifyContactGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceNameCopyOtherContactToMyContactsGroup: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        copyMask: z
          .string()
          .meta({
            description:
              'Required. A field mask to restrict which fields are copied into the new contact. Valid values are: * emailAddresses * names * phoneNumbers',
          })
          .exactOptional(),
        readMask: z
          .string()
          .meta({
            description:
              'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to the copy mask with metadata and membership fields if not set. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
          })
          .exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .meta({
            description:
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          })
          .exactOptional(),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContact: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ResourceNameDeleteContactPhoto: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        personFields: z.string().exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(DeleteContactPhotoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContact: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        personFields: z.string().exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .exactOptional(),
        updatePersonFields: z.string().exactOptional(),
        addresses: z
          .array(AddressSchema)
          .meta({ description: "The person's street addresses." })
          .exactOptional(),
        ageRange: z
          .enum([
            'AGE_RANGE_UNSPECIFIED',
            'LESS_THAN_EIGHTEEN',
            'EIGHTEEN_TO_TWENTY',
            'TWENTY_ONE_OR_OLDER',
          ])
          .meta({
            description:
              "Output only. **DEPRECATED** (Please use `person.ageRanges` instead) The person's age range.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        ageRanges: z
          .array(AgeRangeTypeSchema)
          .meta({ description: "Output only. The person's age ranges.", readOnly: true })
          .exactOptional(),
        biographies: z
          .array(BiographySchema)
          .meta({
            description: "The person's biographies. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        birthdays: z
          .array(BirthdaySchema)
          .meta({
            description: "The person's birthdays. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        braggingRights: z
          .array(BraggingRightsSchema)
          .meta({
            description: "**DEPRECATED**: No data will be returned The person's bragging rights.",
            deprecated: true,
          })
          .exactOptional(),
        calendarUrls: z
          .array(CalendarUrlSchema)
          .meta({ description: "The person's calendar URLs." })
          .exactOptional(),
        clientData: z
          .array(ClientDataSchema)
          .meta({ description: "The person's client data." })
          .exactOptional(),
        coverPhotos: z
          .array(CoverPhotoSchema)
          .meta({ description: "Output only. The person's cover photos.", readOnly: true })
          .exactOptional(),
        emailAddresses: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "The person's email addresses. For `people.connections.list` and `otherContacts.list` the number of email addresses is limited to 100. If a Person has more email addresses the entire set can be obtained by calling GetPeople.",
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'The [HTTP entity tag](https://en.wikipedia.org/wiki/HTTP_ETag) of the resource. Used for web cache validation.',
          })
          .exactOptional(),
        events: z.array(EventSchema).meta({ description: "The person's events." }).exactOptional(),
        externalIds: z
          .array(ExternalIdSchema)
          .meta({ description: "The person's external IDs." })
          .exactOptional(),
        fileAses: z
          .array(FileAsSchema)
          .meta({ description: "The person's file-ases." })
          .exactOptional(),
        genders: z
          .array(GenderSchema)
          .meta({
            description: "The person's genders. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        imClients: z
          .array(ImClientSchema)
          .meta({ description: "The person's instant messaging clients." })
          .exactOptional(),
        interests: z
          .array(InterestSchema)
          .meta({ description: "The person's interests." })
          .exactOptional(),
        locales: z
          .array(LocaleSchema)
          .meta({ description: "The person's locale preferences." })
          .exactOptional(),
        locations: z
          .array(LocationSchema)
          .meta({ description: "The person's locations." })
          .exactOptional(),
        memberships: z
          .array(MembershipSchema)
          .meta({ description: "The person's group memberships." })
          .exactOptional(),
        metadata: PersonMetadataSchema.meta({
          description: 'Output only. Metadata about the person.',
          readOnly: true,
        }).exactOptional(),
        miscKeywords: z
          .array(MiscKeywordSchema)
          .meta({ description: "The person's miscellaneous keywords." })
          .exactOptional(),
        names: z
          .array(NameSchema)
          .meta({
            description: "The person's names. This field is a singleton for contact sources.",
          })
          .exactOptional(),
        nicknames: z
          .array(NicknameSchema)
          .meta({ description: "The person's nicknames." })
          .exactOptional(),
        occupations: z
          .array(OccupationSchema)
          .meta({ description: "The person's occupations." })
          .exactOptional(),
        organizations: z
          .array(OrganizationSchema)
          .meta({ description: "The person's past or current organizations." })
          .exactOptional(),
        phoneNumbers: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              "The person's phone numbers. For `people.connections.list` and `otherContacts.list` the number of phone numbers is limited to 100. If a Person has more phone numbers the entire set can be obtained by calling GetPeople.",
          })
          .exactOptional(),
        photos: z
          .array(PhotoSchema)
          .meta({ description: "Output only. The person's photos.", readOnly: true })
          .exactOptional(),
        relations: z
          .array(RelationSchema)
          .meta({ description: "The person's relations." })
          .exactOptional(),
        relationshipInterests: z
          .array(RelationshipInterestSchema)
          .meta({
            description:
              "Output only. **DEPRECATED**: No data will be returned The person's relationship interests.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        relationshipStatuses: z
          .array(RelationshipStatusSchema)
          .meta({
            description:
              "Output only. **DEPRECATED**: No data will be returned The person's relationship statuses.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        residences: z
          .array(ResidenceSchema)
          .meta({
            description:
              "**DEPRECATED**: (Please use `person.locations` instead) The person's residences.",
            deprecated: true,
          })
          .exactOptional(),
        sipAddresses: z
          .array(SipAddressSchema)
          .meta({ description: "The person's SIP addresses." })
          .exactOptional(),
        skills: z.array(SkillSchema).meta({ description: "The person's skills." }).exactOptional(),
        taglines: z
          .array(TaglineSchema)
          .meta({
            description:
              "Output only. **DEPRECATED**: No data will be returned The person's taglines.",
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        urls: z
          .array(UrlSchema)
          .meta({ description: "The person's associated URLs." })
          .exactOptional(),
        userDefined: z
          .array(UserDefinedSchema)
          .meta({ description: "The person's user defined data." })
          .exactOptional(),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ResourceNameUpdateContactPhoto: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
        personFields: z
          .string()
          .meta({
            description:
              'Optional. A field mask to restrict which fields on the person are returned. Multiple fields can be specified by separating them with commas. Defaults to empty if not set, which will skip the post mutate get. Valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined',
          })
          .exactOptional(),
        photoBytes: z.string().meta({ description: 'Required. Raw photo bytes' }).exactOptional(),
        sources: z
          .array(
            z.enum([
              'READ_SOURCE_TYPE_UNSPECIFIED',
              'READ_SOURCE_TYPE_PROFILE',
              'READ_SOURCE_TYPE_CONTACT',
              'READ_SOURCE_TYPE_DOMAIN_CONTACT',
            ]),
          )
          .meta({
            description:
              'Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT and READ_SOURCE_TYPE_PROFILE if not set.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateContactPhotoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
