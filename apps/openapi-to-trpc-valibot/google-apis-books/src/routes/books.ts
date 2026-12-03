import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnnotationSchema,
  AnnotationsSchema,
  AnnotationsSummarySchema,
  AnnotationsdataSchema,
  BooksAnnotationsRangeSchema,
  BooksCloudloadingResourceSchema,
  BooksVolumesRecommendedRateResponseSchema,
  BookshelfSchema,
  BookshelvesSchema,
  CategorySchema,
  DictionaryAnnotationdataSchema,
  DiscoveryclustersSchema,
  DownloadAccessesSchema,
  EmptySchema,
  FamilyInfoSchema,
  LayersummariesSchema,
  LayersummarySchema,
  MetadataSchema,
  NotificationSchema,
  OffersSchema,
  ReadingPositionSchema,
  RequestAccessDataSchema,
  SeriesSchema,
  SeriesmembershipSchema,
  UsersettingsSchema,
  Volume2Schema,
  VolumeSchema,
  VolumeannotationSchema,
  VolumeannotationsSchema,
  VolumesSchema,
} from '../components'

const t = initTRPC.create()

export const booksRouter = t.router({
  postBooksV1CloudloadingAddBook: t.procedure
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
          drive_document_id: v.string(),
          mime_type: v.string(),
          name: v.string(),
          upload_client_token: v.string(),
        }),
      ),
    )
    .output(BooksCloudloadingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingDeleteBook: t.procedure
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
        volumeId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingUpdateBook: t.procedure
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
          author: v.string(),
          processingState: v.string(),
          title: v.string(),
          volumeId: v.string(),
        }),
      ),
    )
    .output(BooksCloudloadingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1DictionaryListOfflineMetadata: t.procedure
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
        cpksver: v.string(),
      }),
    )
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1FamilysharingGetFamilyInfo: t.procedure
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
          source: v.string(),
        }),
      ),
    )
    .output(FamilyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingShare: t.procedure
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
          docId: v.string(),
          source: v.string(),
          volumeId: v.string(),
        }),
      ),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingUnshare: t.procedure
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
          docId: v.string(),
          source: v.string(),
          volumeId: v.string(),
        }),
      ),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MyconfigGetUserSettings: t.procedure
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
          country: v.string(),
        }),
      ),
    )
    .output(UsersettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigReleaseDownloadAccess: t.procedure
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
        cpksver: v.string(),
        volumeIds: v.array(v.string()),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(DownloadAccessesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigRequestAccess: t.procedure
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
        cpksver: v.string(),
        nonce: v.string(),
        source: v.string(),
        volumeId: v.string(),
        licenseTypes: v.optional(
          v.picklist(['LICENSE_TYPES_UNDEFINED', 'BOTH', 'CONCURRENT', 'DOWNLOAD']),
        ),
        locale: v.optional(v.string()),
      }),
    )
    .output(RequestAccessDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigSyncVolumeLicenses: t.procedure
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
        cpksver: v.string(),
        nonce: v.string(),
        source: v.string(),
        features: v.optional(v.array(v.picklist(['FEATURES_UNDEFINED', 'RENTALS']))),
        includeNonComicsSeries: v.optional(v.boolean()),
        locale: v.optional(v.string()),
        showPreorders: v.optional(v.boolean()),
        volumeIds: v.optional(v.array(v.string())),
      }),
    )
    .output(VolumesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigUpdateUserSettings: t.procedure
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
          kind: v.pipe(v.string(), v.description('Resource type.')),
          notesExport: v.pipe(
            v.partial(v.object({ folderName: v.string(), isEnabled: v.boolean() })),
            v.description('User settings in sub-objects, each for different purposes.'),
          ),
          notification: v.partial(
            v.object({
              matchMyInterests: v.partial(v.object({ opted_state: v.string() })),
              moreFromAuthors: v.partial(v.object({ opted_state: v.string() })),
              moreFromSeries: v.partial(v.object({ opted_state: v.string() })),
              priceDrop: v.partial(v.object({ opted_state: v.string() })),
              rewardExpirations: v.partial(v.object({ opted_state: v.string() })),
            }),
          ),
        }),
      ),
    )
    .output(UsersettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryAnnotations: t.procedure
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
          contentVersion: v.string(),
          layerId: v.string(),
          layerIds: v.array(v.string()),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(40)),
          pageToken: v.string(),
          showDeleted: v.boolean(),
          source: v.string(),
          updatedMax: v.string(),
          updatedMin: v.string(),
          volumeId: v.string(),
        }),
      ),
    )
    .output(AnnotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotations: t.procedure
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
          annotationId: v.string(),
          country: v.string(),
          showOnlySummaryInResponse: v.boolean(),
          source: v.string(),
          afterSelectedText: v.pipe(
            v.string(),
            v.description(
              'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
          beforeSelectedText: v.pipe(
            v.string(),
            v.description(
              'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
          clientVersionRanges: v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation sent by client.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version the client sent in.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation sent by client.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation sent by client.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation sent by client.'),
                ),
              }),
            ),
            v.description('Selection ranges sent from the client.'),
          ),
          created: v.pipe(
            v.string(),
            v.description('Timestamp for the created time of this annotation.'),
          ),
          currentVersionRanges: v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation for version above.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version applicable to ranges below.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation for version above.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation for version above.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation for version above.'),
                ),
              }),
            ),
            v.description('Selection ranges for the most recent content version.'),
          ),
          data: v.pipe(v.string(), v.description('User-created data for this annotation.')),
          deleted: v.pipe(v.boolean(), v.description('Indicates that this annotation is deleted.')),
          highlightStyle: v.pipe(
            v.string(),
            v.description('The highlight style for this annotation.'),
          ),
          id: v.pipe(v.string(), v.description('Id of this annotation, in the form of a GUID.')),
          kind: v.pipe(v.string(), v.description('Resource type.')),
          layerId: v.pipe(v.string(), v.description('The layer this annotation is for.')),
          layerSummary: v.partial(
            v.object({
              allowedCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Maximum allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
              limitType: v.pipe(
                v.string(),
                v.description(
                  'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
                ),
              ),
              remainingCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Remaining allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
            }),
          ),
          pageIds: v.pipe(v.array(v.string()), v.description('Pages that this annotation spans.')),
          selectedText: v.pipe(v.string(), v.description('Excerpt from the volume.')),
          selfLink: v.pipe(v.string(), v.description('URL to this resource.')),
          updated: v.pipe(
            v.string(),
            v.description('Timestamp for the last time this annotation was modified.'),
          ),
          volumeId: v.pipe(
            v.string(),
            v.description('The volume that this annotation belongs to.'),
          ),
        }),
      ),
    )
    .output(AnnotationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotationsSummary: t.procedure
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
        layerIds: v.array(v.string()),
        volumeId: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(AnnotationsSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBooksV1MylibraryAnnotationsAnnotationId: t.procedure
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
        annotationId: v.string(),
        source: v.optional(v.string()),
        afterSelectedText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
        ),
        beforeSelectedText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
        ),
        clientVersionRanges: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation sent by client.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version the client sent in.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation sent by client.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation sent by client.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation sent by client.'),
                ),
              }),
            ),
            v.description('Selection ranges sent from the client.'),
          ),
        ),
        created: v.optional(
          v.pipe(v.string(), v.description('Timestamp for the created time of this annotation.')),
        ),
        currentVersionRanges: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation for version above.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version applicable to ranges below.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation for version above.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation for version above.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation for version above.'),
                ),
              }),
            ),
            v.description('Selection ranges for the most recent content version.'),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('User-created data for this annotation.')),
        ),
        deleted: v.optional(
          v.pipe(v.boolean(), v.description('Indicates that this annotation is deleted.')),
        ),
        highlightStyle: v.optional(
          v.pipe(v.string(), v.description('The highlight style for this annotation.')),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Id of this annotation, in the form of a GUID.')),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('Resource type.'))),
        layerId: v.optional(v.pipe(v.string(), v.description('The layer this annotation is for.'))),
        layerSummary: v.optional(
          v.partial(
            v.object({
              allowedCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Maximum allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
              limitType: v.pipe(
                v.string(),
                v.description(
                  'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
                ),
              ),
              remainingCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Remaining allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
            }),
          ),
        ),
        pageIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Pages that this annotation spans.')),
        ),
        selectedText: v.optional(v.pipe(v.string(), v.description('Excerpt from the volume.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('URL to this resource.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp for the last time this annotation was modified.'),
          ),
        ),
        volumeId: v.optional(
          v.pipe(v.string(), v.description('The volume that this annotation belongs to.')),
        ),
      }),
    )
    .output(AnnotationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBooksV1MylibraryAnnotationsAnnotationId: t.procedure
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
        annotationId: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelves: t.procedure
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
          source: v.string(),
        }),
      ),
    )
    .output(BookshelvesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelf: t.procedure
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
        shelf: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(BookshelfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfAddVolume: t.procedure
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
        shelf: v.string(),
        volumeId: v.string(),
        reason: v.optional(
          v.picklist(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING']),
        ),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfClearVolumes: t.procedure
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
        shelf: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfMoveVolume: t.procedure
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
        shelf: v.string(),
        volumeId: v.string(),
        volumePosition: v.pipe(v.number(), v.integer()),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfRemoveVolume: t.procedure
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
        shelf: v.string(),
        volumeId: v.string(),
        reason: v.optional(v.picklist(['REASON_UNDEFINED', 'ONBOARDING'])),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelfVolumes: t.procedure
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
        shelf: v.string(),
        country: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        projection: v.optional(v.picklist(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
        q: v.optional(v.string()),
        showPreorders: v.optional(v.boolean()),
        source: v.optional(v.string()),
        startIndex: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryReadingpositionsVolumeId: t.procedure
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
        volumeId: v.string(),
        contentVersion: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(ReadingPositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryReadingpositionsVolumeIdSetPosition: t.procedure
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
        volumeId: v.string(),
        position: v.string(),
        timestamp: v.string(),
        action: v.optional(
          v.picklist([
            'ACTION_UNDEFINED',
            'bookmark',
            'chapter',
            'next-page',
            'prev-page',
            'scroll',
            'search',
          ]),
        ),
        contentVersion: v.optional(v.string()),
        deviceCookie: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1NotificationGet: t.procedure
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
        notification_id: v.string(),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategories: t.procedure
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
          locale: v.string(),
        }),
      ),
    )
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategoryVolumes: t.procedure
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
          categoryId: v.array(v.string()),
          locale: v.string(),
          maxAllowedMaturityRating: v.picklist([
            'MAX_ALLOWED_MATURITY_RATING_UNDEFINED',
            'MATURE',
            'not-mature',
          ]),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(Volume2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PersonalizedstreamGet: t.procedure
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
          locale: v.string(),
          maxAllowedMaturityRating: v.picklist([
            'MAX_ALLOWED_MATURITY_RATING_UNDEFINED',
            'MATURE',
            'not-mature',
          ]),
          source: v.string(),
        }),
      ),
    )
    .output(DiscoveryclustersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferAccept: t.procedure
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
          androidId: v.string(),
          device: v.string(),
          manufacturer: v.string(),
          model: v.string(),
          offerId: v.string(),
          product: v.string(),
          serial: v.string(),
          volumeId: v.string(),
        }),
      ),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferDismiss: t.procedure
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
          androidId: v.string(),
          device: v.string(),
          manufacturer: v.string(),
          model: v.string(),
          offerId: v.string(),
          product: v.string(),
          serial: v.string(),
        }),
      ),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PromoofferGet: t.procedure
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
          androidId: v.string(),
          device: v.string(),
          manufacturer: v.string(),
          model: v.string(),
          product: v.string(),
          serial: v.string(),
        }),
      ),
    )
    .output(OffersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesGet: t.procedure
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
        series_id: v.array(v.string()),
      }),
    )
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesMembershipGet: t.procedure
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
        series_id: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        page_token: v.optional(v.string()),
      }),
    )
    .output(SeriesmembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelves: t.procedure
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
        userId: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(BookshelvesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelf: t.procedure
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
        userId: v.string(),
        shelf: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(BookshelfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelfVolumes: t.procedure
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
        userId: v.string(),
        shelf: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        showPreorders: v.optional(v.boolean()),
        source: v.optional(v.string()),
        startIndex: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1Volumes: t.procedure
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
        q: v.string(),
        download: v.optional(v.picklist(['DOWNLOAD_UNDEFINED', 'EPUB'])),
        filter: v.optional(
          v.picklist([
            'FILTER_UNDEFINED',
            'ebooks',
            'free-ebooks',
            'full',
            'paid-ebooks',
            'partial',
          ]),
        ),
        langRestrict: v.optional(v.string()),
        libraryRestrict: v.optional(
          v.picklist(['LIBRARY_RESTRICT_UNDEFINED', 'my-library', 'no-restrict']),
        ),
        maxAllowedMaturityRating: v.optional(
          v.picklist(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(40))),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNDEFINED', 'newest', 'relevance'])),
        partner: v.optional(v.string()),
        printType: v.optional(v.picklist(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES'])),
        projection: v.optional(v.picklist(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
        showPreorders: v.optional(v.boolean()),
        source: v.optional(v.string()),
        startIndex: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesMybooks: t.procedure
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
          acquireMethod: v.array(
            v.picklist([
              'ACQUIRE_METHOD_UNDEFINED',
              'FAMILY_SHARED',
              'PREORDERED',
              'PREVIOUSLY_RENTED',
              'PUBLIC_DOMAIN',
              'PURCHASED',
              'RENTED',
              'SAMPLE',
              'UPLOADED',
            ]),
          ),
          country: v.string(),
          locale: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          processingState: v.array(
            v.picklist([
              'PROCESSING_STATE_UNDEFINED',
              'COMPLETED_FAILED',
              'COMPLETED_SUCCESS',
              'RUNNING',
            ]),
          ),
          source: v.string(),
          startIndex: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
      ),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesRecommended: t.procedure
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
          locale: v.string(),
          maxAllowedMaturityRating: v.picklist([
            'MAX_ALLOWED_MATURITY_RATING_UNDEFINED',
            'MATURE',
            'not-mature',
          ]),
          source: v.string(),
        }),
      ),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1VolumesRecommendedRate: t.procedure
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
        rating: v.picklist(['RATING_UNDEFINED', 'HAVE_IT', 'NOT_INTERESTED']),
        volumeId: v.string(),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(BooksVolumesRecommendedRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesUseruploaded: t.procedure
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
          locale: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(40)),
          processingState: v.array(
            v.picklist([
              'PROCESSING_STATE_UNDEFINED',
              'COMPLETED_FAILED',
              'COMPLETED_SUCCESS',
              'RUNNING',
            ]),
          ),
          source: v.string(),
          startIndex: v.pipe(v.number(), v.integer(), v.minValue(0)),
          volumeId: v.array(v.string()),
        }),
      ),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeId: t.procedure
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
        volumeId: v.string(),
        country: v.optional(v.string()),
        includeNonComicsSeries: v.optional(v.boolean()),
        partner: v.optional(v.string()),
        projection: v.optional(v.picklist(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
        source: v.optional(v.string()),
        user_library_consistent_read: v.optional(v.boolean()),
      }),
    )
    .output(VolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdAssociated: t.procedure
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
        volumeId: v.string(),
        association: v.optional(
          v.picklist([
            'ASSOCIATION_UNDEFINED',
            'end-of-sample',
            'end-of-volume',
            'related-for-play',
          ]),
        ),
        locale: v.optional(v.string()),
        maxAllowedMaturityRating: v.optional(
          v.picklist(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
        ),
        source: v.optional(v.string()),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerId: t.procedure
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
        volumeId: v.string(),
        layerId: v.string(),
        contentVersion: v.string(),
        endOffset: v.optional(v.string()),
        endPosition: v.optional(v.string()),
        locale: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200))),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
        source: v.optional(v.string()),
        startOffset: v.optional(v.string()),
        startPosition: v.optional(v.string()),
        updatedMax: v.optional(v.string()),
        updatedMin: v.optional(v.string()),
        volumeAnnotationsVersion: v.optional(v.string()),
      }),
    )
    .output(VolumeannotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId: t.procedure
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
        volumeId: v.string(),
        layerId: v.string(),
        annotationId: v.string(),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(VolumeannotationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdData: t.procedure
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
        volumeId: v.string(),
        layerId: v.string(),
        contentVersion: v.string(),
        annotationDataId: v.optional(v.array(v.string())),
        h: v.optional(v.pipe(v.number(), v.integer())),
        locale: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200))),
        pageToken: v.optional(v.string()),
        scale: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        source: v.optional(v.string()),
        updatedMax: v.optional(v.string()),
        updatedMin: v.optional(v.string()),
        w: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AnnotationsdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId: t.procedure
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
        volumeId: v.string(),
        layerId: v.string(),
        annotationDataId: v.string(),
        contentVersion: v.string(),
        allowWebDefinitions: v.optional(v.boolean()),
        h: v.optional(v.pipe(v.number(), v.integer())),
        locale: v.optional(v.string()),
        scale: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        source: v.optional(v.string()),
        w: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DictionaryAnnotationdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummary: t.procedure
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
        volumeId: v.string(),
        contentVersion: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200))),
        pageToken: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(LayersummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummarySummaryId: t.procedure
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
        volumeId: v.string(),
        summaryId: v.string(),
        contentVersion: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(LayersummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
