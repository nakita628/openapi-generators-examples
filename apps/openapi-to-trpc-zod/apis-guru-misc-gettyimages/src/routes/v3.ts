import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddBoardAssetsResultSchema,
  AffiliateImageSearchResponseSchema,
  AffiliateSearchStyleSchema,
  AffiliateVideoSearchResponseSchema,
  AgeOfPeopleFilterTypeSchema,
  ArtistsImageSearchFieldValuesSchema,
  ArtistsVideoSearchFieldValuesSchema,
  AssetChangesSchema,
  AssetDownloadHistoryResultsSchema,
  AssetLicensingResponseSchema,
  AssetUsageSchema,
  AssociatedVideoDetailFieldValuesSchema,
  BlendedImageSortOrderSchema,
  BoardAssetSchema,
  BoardCreatedSchema,
  BoardDetailSchema,
  BoardInfoSchema,
  BoardListSchema,
  BoardRelationshipSchema,
  BoardSortOrderSchema,
  ChannelSchema,
  CollectionsFilterTypeSchema,
  CollectionsListSchema,
  CommentCreatedSchema,
  CommentsListSchema,
  CompositionsFilterTypeSchema,
  CountriesListSchema,
  CreateImageSearchFacetsFieldsSchema,
  CreateVideoSearchFacetsFieldsSchema,
  CreativeImageSearchResultsSchema,
  CreativeImageSortOrderSchema,
  CreativeImagesFieldValuesSchema,
  CreativeVideoSearchResultsSchema,
  CreativeVideoSortOrderSchema,
  CreativeVideosFieldValuesSchema,
  CustomerInfoResponseSchema,
  DownloadFileTypeSchema,
  EditorialGraphicalStyleSchema,
  EditorialImageSearchFacetsFieldsSchema,
  EditorialImageSearchResultsSchema,
  EditorialImagesFieldValuesSchema,
  EditorialSegmentContractSchema,
  EditorialVideoSearchFacetsFieldsSchema,
  EditorialVideoSearchResultsSchema,
  EditorialVideoTypeSchema,
  EditorialVideosFieldValuesSchema,
  EthnicityFilterTypeSchema,
  EventDetailFieldValuesSchema,
  EventFieldValuesSchema,
  EventSearchSortOrderSchema,
  EventsSearchResultSchema,
  ExtendedLicensesSchema,
  GetDownloadsResponseSchema,
  GetSendEventsResponseSchema,
  GraphicalStyleSchema,
  GraphicalStylesFilterTypeSchema,
  ImageDetailFieldValuesSchema,
  ImageOrientationRequestSchema,
  ImageSearchItemSearchResultsSchema,
  ImageTechniquesFilterTypeSchema,
  ImagesDetailResultsSchema,
  ImagesFieldValuesSchema,
  LicenseModelVideoRequestSchema,
  NumberOfPeopleFilterTypeSchema,
  OrderDetailSchema,
  PreviousAssetPurchasesSchema,
  ProductFieldValuesSchema,
  ProductTypeForDownloadsSchema,
  ProductsResultSchema,
  ReleaseStatusSchema,
  ReportUsageBatchResponseSchema,
  SearchByImageResourceResultsSchema,
  SearchFileTypeSchema,
  SortOrderSchema,
  TeeShirtSizeSchema,
  VideoAspectRatioFilterTypeSchema,
  VideoDetailFieldValuesSchema,
  VideoFormatsRequestSchema,
  VideoFrameRatesSchema,
  VideoOrientationRequestSchema,
  ViewpointsFilterTypeSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3AffiliatesSearchImages: t.procedure
    .input(
      z.object({
        phrase: z
          .string()
          .nullable()
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        style: AffiliateSearchStyleSchema.exactOptional(),
      }),
    )
    .output(AffiliateImageSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AffiliatesSearchVideos: t.procedure
    .input(z.object({ phrase: z.string().nullable().exactOptional() }))
    .output(AffiliateVideoSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ArtistsImages: t.procedure
    .input(
      z.object({
        artist_name: z
          .string()
          .nullable()
          .meta({ description: 'Name of artist for desired images' })
          .exactOptional(),
        fields: z
          .array(ArtistsImageSearchFieldValuesSchema)
          .nullable()
          .meta({
            description:
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default page is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(10)
          .meta({
            description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ArtistsVideos: t.procedure
    .input(
      z.object({
        artist_name: z
          .string()
          .nullable()
          .meta({ description: 'Name of artist for desired images' })
          .exactOptional(),
        fields: z
          .array(ArtistsVideoSearchFieldValuesSchema)
          .nullable()
          .meta({
            description:
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default page is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(10)
          .meta({
            description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3AssetChangesChangeSets: t.procedure
    .input(
      z.object({
        channel_id: z
          .int32()
          .meta({
            description:
              'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
          })
          .exactOptional(),
        batch_size: z
          .int32()
          .nullable()
          .meta({
            description:
              'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
          })
          .exactOptional(),
      }),
    )
    .output(AssetChangesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3AssetChangesChangeSetsChangeSetId: t.procedure
    .input(
      z.object({
        'change-set-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AssetChangesChannels: t.procedure.output(z.array(ChannelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3AssetLicensingAssetId: t.procedure
    .input(
      z.object({
        assetId: z
          .string()
          .nullable()
          .meta({ description: 'Getty Images assetId - examples 520621493, 112301284' }),
        extended_licenses: z.array(ExtendedLicensesSchema),
        use_team_credits: z.boolean().meta({ description: 'Defaults to false.' }).exactOptional(),
      }),
    )
    .output(AssetLicensingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AssetManagementAssetsSendEvents: t.procedure
    .input(
      z.object({
        last_offset: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
          })
          .exactOptional(),
        event_count: z
          .int32()
          .nullable()
          .meta({
            description:
              'Specifies the number of events to return. Default is 50, maximum value is 100.',
          })
          .exactOptional(),
      }),
    )
    .output(GetSendEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Boards: t.procedure
    .input(
      z.object({
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        board_relationship: BoardRelationshipSchema.exactOptional(),
        sort_order: BoardSortOrderSchema.exactOptional(),
        pageSize: z
          .int32()
          .default(30)
          .meta({
            description: 'Request number of boards to return in each page. (default is 30).',
          })
          .exactOptional(),
      }),
    )
    .output(BoardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Boards: t.procedure
    .input(BoardInfoSchema)
    .output(BoardCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BoardsBoardId: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Retrieve details for a specific board.' }),
      }),
    )
    .output(BoardDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardId: t.procedure
    .input(
      z.object({
        board_id: z.string().nullable().meta({ description: 'Specify the board to update.' }),
        description: z.string().nullable().exactOptional(),
        name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardId: t.procedure
    .input(
      z.object({
        board_id: z.string().nullable().meta({ description: 'Specify the board to delete.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardIdAssets: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to add assets to.' }),
        body: z
          .array(BoardAssetSchema)
          .nullable()
          .meta({ description: 'List assets to add to the board.' }),
      }),
    )
    .output(AddBoardAssetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdAssets: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to remove assets from.' }),
        asset_ids: z
          .array(z.string())
          .nullable()
          .meta({ description: 'List the assets to be removed from the board.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardIdAssetsAssetId: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to add an asset to.' }),
        asset_id: z
          .string()
          .nullable()
          .meta({
            description:
              "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdAssetsAssetId: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to remove an asset from.' }),
        asset_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the asset to remove from the board.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BoardsBoardIdComments: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to retrieve comments from.' }),
      }),
    )
    .output(CommentsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BoardsBoardIdComments: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to add a comment to.' }),
        text: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdCommentsCommentId: t.procedure
    .input(
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board containing the comment to delete.' }),
        comment_id: z.string().nullable().meta({ description: 'Specify the comment to delete.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Collections: t.procedure.output(CollectionsListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3Countries: t.procedure.output(CountriesListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3CustomersCurrent: t.procedure.output(CustomerInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3Downloads: t.procedure
    .input(
      z.object({
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
          })
          .exactOptional(),
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
          })
          .exactOptional(),
        use_time: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
        product_type: ProductTypeForDownloadsSchema.exactOptional(),
        company_downloads: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    )
    .output(GetDownloadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3DownloadsImagesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
          }),
        auto_download: z
          .boolean()
          .default(true)
          .meta({
            description:
              '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
          })
          .exactOptional(),
        file_type: DownloadFileTypeSchema.exactOptional(),
        height: z
          .string()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
          })
          .exactOptional(),
        product_id: z
          .int32()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
          })
          .exactOptional(),
        product_type: ProductTypeForDownloadsSchema.exactOptional(),
        use_team_credits: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          })
          .exactOptional(),
        download_notes: z.string().nullable().exactOptional(),
        project_code: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3DownloadsVideosId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
          }),
        auto_download: z
          .boolean()
          .default(false)
          .meta({
            description:
              '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
          })
          .exactOptional(),
        size: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the size to be downloaded.' })
          .exactOptional(),
        product_id: z
          .int32()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
          })
          .exactOptional(),
        product_type: ProductTypeForDownloadsSchema.exactOptional(),
        use_team_credits: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          })
          .exactOptional(),
        download_notes: z.string().nullable().exactOptional(),
        project_code: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Events: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.int32())
          .nullable()
          .meta({ description: 'A comma separated list of event ids.' })
          .exactOptional(),
        fields: z
          .array(EventDetailFieldValuesSchema)
          .nullable()
          .meta({ description: 'A comma separated list of fields to return in the response.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3EventsId: t.procedure
    .input(
      z.object({
        id: z.int32().meta({ description: 'An event id.' }),
        fields: z
          .array(EventDetailFieldValuesSchema)
          .nullable()
          .meta({ description: 'A comma separated list of fields to return in the response.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Images: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
          })
          .exactOptional(),
        fields: z
          .array(ImageDetailFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          })
          .exactOptional(),
      }),
    )
    .output(ImagesDetailResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description: 'An image id. For more than one image please use the /v3/images endpoint.',
          }),
        fields: z
          .array(ImageDetailFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          })
          .exactOptional(),
      }),
    )
    .output(ImagesDetailResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdDownloadhistory: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'An image id.' }),
        company_downloads: z
          .boolean()
          .meta({
            description:
              'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    )
    .output(AssetDownloadHistoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdSameSeries: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Identifies an existing image' }),
        fields: z
          .array(ImagesFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdSimilar: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Identifies an existing image' }),
        fields: z
          .array(ImagesFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3OrdersId: t.procedure
    .input(z.object({ id: z.int32().meta({ description: 'An order id.' }) }))
    .output(OrderDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Products: t.procedure
    .input(
      z.object({
        fields: z
          .array(ProductFieldValuesSchema)
          .nullable()
          .meta({
            description:
              'Comma separated list of fields. Allows product download requirements to be returned.',
          })
          .exactOptional(),
      }),
    )
    .output(ProductsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PurchasedAssets: t.procedure
    .input(
      z.object({
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(75)
          .meta({ description: 'Specifies page size. Default is 75, maximum page_size is 100.' })
          .exactOptional(),
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
          })
          .exactOptional(),
        company_purchases: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    )
    .output(PreviousAssetPurchasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SearchByImageUploadsFileName: t.procedure
    .input(z.object({ 'file-name': z.string().nullable().meta({ description: '' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchEvents: t.procedure
    .input(
      z.object({
        editorial_segment: EditorialSegmentContractSchema.exactOptional(),
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
          })
          .exactOptional(),
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
          })
          .exactOptional(),
        fields: z
          .array(EventFieldValuesSchema)
          .nullable()
          .meta({
            description: "Specifies fields to return. Default set is 'id','name','start_date'.",
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({
            description: 'Request results starting at a page number (default is 1, maximum is 50).',
          })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({
            description:
              'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Filters to events related to this phrase' })
          .exactOptional(),
        sort_order: EventSearchSortOrderSchema.exactOptional(),
      }),
    )
    .output(EventsSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImages: t.procedure
    .input(
      z.object({
        age_of_people: z
          .array(AgeOfPeopleFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on the age of individuals in an image.' })
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for images by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        collection_codes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
          })
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        color: z
          .string()
          .nullable()
          .meta({
            description:
              'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
          })
          .exactOptional(),
        compositions: z
          .array(CompositionsFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on image composition.' })
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        embed_content_only: z
          .boolean()
          .default(false)
          .meta({
            description: 'Restrict search results to embeddable images. The default is false.',
          })
          .exactOptional(),
        event_ids: z
          .array(z.int32())
          .nullable()
          .meta({ description: 'Filter based on specific events' })
          .exactOptional(),
        ethnicity: z
          .array(EthnicityFilterTypeSchema)
          .nullable()
          .meta({
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          })
          .exactOptional(),
        exclude_nudity: z
          .boolean()
          .default(false)
          .meta({ description: 'Excludes images containing nudity. The default is false.' })
          .exactOptional(),
        fields: z
          .array(ImagesFieldValuesSchema)
          .nullable()
          .meta({ description: "Specifies fields to return. Defaults to 'summary_set'." })
          .exactOptional(),
        file_types: z
          .array(SearchFileTypeSchema)
          .nullable()
          .meta({ description: 'Return only images having a specific file type.' })
          .exactOptional(),
        graphical_styles: z
          .array(GraphicalStyleSchema)
          .nullable()
          .meta({ description: 'Filter based on graphical style of the image.' })
          .exactOptional(),
        graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
        include_related_searches: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        minimum_size: TeeShirtSizeSchema.exactOptional(),
        number_of_people: z
          .array(NumberOfPeopleFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on the number of people in the image.' })
          .exactOptional(),
        orientations: z
          .array(ImageOrientationRequestSchema)
          .nullable()
          .meta({ description: 'Return only images with selected aspect ratios.' })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        sort_order: BlendedImageSortOrderSchema.exactOptional(),
        specific_people: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Return only images associated with specific people (using a comma-delimited list).',
          })
          .exactOptional(),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesCreative: t.procedure
    .input(
      z.object({
        age_of_people: z
          .array(AgeOfPeopleFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on the age of individuals in an image.' })
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for images by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        collection_codes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
          })
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        color: z
          .string()
          .nullable()
          .meta({
            description:
              'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
          })
          .exactOptional(),
        compositions: z
          .array(CompositionsFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on image composition.' })
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        embed_content_only: z
          .boolean()
          .default(false)
          .meta({
            description: 'Restrict search results to embeddable images. The default is false.',
          })
          .exactOptional(),
        ethnicity: z
          .array(EthnicityFilterTypeSchema)
          .nullable()
          .meta({
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          })
          .exactOptional(),
        exclude_keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        exclude_nudity: z
          .boolean()
          .default(false)
          .meta({ description: 'Excludes images containing nudity. The default is false.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
          })
          .exactOptional(),
        fields: z
          .array(CreativeImagesFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          })
          .exactOptional(),
        file_types: z
          .array(SearchFileTypeSchema)
          .nullable()
          .meta({ description: 'Return only images having a specific file type.' })
          .exactOptional(),
        graphical_styles: z
          .array(GraphicalStyleSchema)
          .nullable()
          .meta({ description: 'Filter based on graphical style of the image.' })
          .exactOptional(),
        graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
        include_related_searches: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        minimum_size: TeeShirtSizeSchema.exactOptional(),
        number_of_people: z
          .array(NumberOfPeopleFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on the number of people in the image.' })
          .exactOptional(),
        orientations: z
          .array(ImageOrientationRequestSchema)
          .nullable()
          .meta({ description: 'Return only images with selected aspect ratios.' })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        safe_search: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          })
          .exactOptional(),
        sort_order: CreativeImageSortOrderSchema.exactOptional(),
        facet_fields: z
          .array(CreateImageSearchFacetsFieldsSchema)
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          })
          .exactOptional(),
        include_facets: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          })
          .exactOptional(),
        facet_max_count: z
          .int32()
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesCreativeByImage: t.procedure
    .input(
      z.object({
        asset_id: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the Getty image id to use in the search.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
          })
          .exactOptional(),
        facet_fields: z
          .array(CreateImageSearchFacetsFieldsSchema)
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
          })
          .exactOptional(),
        facet_max_count: z
          .int32()
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        fields: z
          .array(CreativeImagesFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          })
          .exactOptional(),
        image_url: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the location of the image to use in the search.' })
          .exactOptional(),
        include_facets: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        product_types: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchByImageResourceResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesEditorial: t.procedure
    .input(
      z.object({
        age_of_people: z
          .array(AgeOfPeopleFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on the age of individuals in an image.' })
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for images by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        collection_codes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
          })
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        compositions: z
          .array(CompositionsFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on image composition.' })
          .exactOptional(),
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
          })
          .exactOptional(),
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
          })
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        editorial_segments: z
          .array(EditorialSegmentContractSchema)
          .nullable()
          .meta({ description: 'Return only events with a matching editorial segment.' })
          .exactOptional(),
        embed_content_only: z
          .boolean()
          .default(false)
          .meta({
            description: 'Restrict search results to embeddable images. The default is false.',
          })
          .exactOptional(),
        ethnicity: z
          .array(EthnicityFilterTypeSchema)
          .nullable()
          .meta({
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          })
          .exactOptional(),
        event_ids: z
          .array(z.int32())
          .nullable()
          .meta({ description: 'Filter based on specific events' })
          .exactOptional(),
        exclude_keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        fields: z
          .array(EditorialImagesFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          })
          .exactOptional(),
        file_types: z
          .array(SearchFileTypeSchema)
          .nullable()
          .meta({ description: 'Return only images having a specific file type.' })
          .exactOptional(),
        graphical_styles: z
          .array(EditorialGraphicalStyleSchema)
          .nullable()
          .meta({ description: 'Filter based on graphical style of the image.' })
          .exactOptional(),
        graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
        include_related_searches: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        minimum_size: TeeShirtSizeSchema.exactOptional(),
        number_of_people: z
          .array(NumberOfPeopleFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on the number of people in the image.' })
          .exactOptional(),
        orientations: z
          .array(ImageOrientationRequestSchema)
          .nullable()
          .meta({ description: 'Return only images with selected aspect ratios.' })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        sort_order: SortOrderSchema.exactOptional(),
        specific_people: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Return only images associated with specific people (using a comma-delimited list).',
          })
          .exactOptional(),
        minimum_quality_rank: z
          .int32()
          .nullable()
          .meta({
            description:
              'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
          })
          .exactOptional(),
        facet_fields: z
          .array(EditorialImageSearchFacetsFieldsSchema)
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          })
          .exactOptional(),
        include_facets: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          })
          .exactOptional(),
        facet_max_count: z
          .int32()
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
      }),
    )
    .output(EditorialImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosCreative: t.procedure
    .input(
      z.object({
        age_of_people: z
          .array(AgeOfPeopleFilterTypeSchema)
          .nullable()
          .meta({
            description: 'Provides filtering according to the age of individuals in a video.',
          })
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        aspect_ratios: z
          .array(VideoAspectRatioFilterTypeSchema)
          .nullable()
          .meta({ description: 'Search for videos by specific aspect ratios.' })
          .exactOptional(),
        collection_codes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Provides filtering by collection code.' })
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        compositions: z
          .array(CompositionsFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on video composition.' })
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        exclude_nudity: z
          .boolean()
          .default(false)
          .meta({ description: 'Excludes videos containing nudity. The default is false.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
          })
          .exactOptional(),
        exclude_keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        fields: z
          .array(CreativeVideosFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          })
          .exactOptional(),
        format_available: VideoFormatsRequestSchema.exactOptional(),
        frame_rates: z
          .array(VideoFrameRatesSchema)
          .nullable()
          .meta({ description: 'Provides filtering by video frame rate (frames/second).' })
          .exactOptional(),
        image_techniques: z
          .array(ImageTechniquesFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on image technique.' })
          .exactOptional(),
        include_related_searches: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        license_models: z
          .array(LicenseModelVideoRequestSchema)
          .nullable()
          .meta({ description: 'Specifies the video licensing model(s).' })
          .exactOptional(),
        orientations: z
          .array(VideoOrientationRequestSchema)
          .nullable()
          .meta({ description: 'Return only videos with selected orientations.' })
          .exactOptional(),
        min_clip_length: z
          .int32()
          .default(0)
          .meta({ description: 'Provides filtering by minimum length of video clip, in seconds' })
          .exactOptional(),
        max_clip_length: z
          .int32()
          .default(0)
          .meta({ description: 'Provides filtering by maximum length of video, in seconds' })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Free-text search query.' })
          .exactOptional(),
        safe_search: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          })
          .exactOptional(),
        sort_order: CreativeVideoSortOrderSchema.exactOptional(),
        release_status: ReleaseStatusSchema.exactOptional(),
        facet_fields: z
          .array(CreateVideoSearchFacetsFieldsSchema)
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          })
          .exactOptional(),
        facet_max_count: z
          .int32()
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        include_facets: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          })
          .exactOptional(),
        viewpoints: z
          .array(ViewpointsFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on viewpoint.' })
          .exactOptional(),
      }),
    )
    .output(CreativeVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosCreativeByImage: t.procedure
    .input(
      z.object({
        asset_id: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the Getty video id to use in the search.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
          })
          .exactOptional(),
        facet_fields: z
          .array(CreateVideoSearchFacetsFieldsSchema)
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
          })
          .exactOptional(),
        facet_max_count: z
          .int32()
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        fields: z
          .array(CreativeVideosFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          })
          .exactOptional(),
        image_url: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the location of the image to use in the search.' })
          .exactOptional(),
        include_facets: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        product_types: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosEditorial: t.procedure
    .input(
      z.object({
        age_of_people: z
          .array(AgeOfPeopleFilterTypeSchema)
          .nullable()
          .meta({
            description: 'Provides filtering according to the age of individuals in a video.',
          })
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        aspect_ratios: z
          .array(VideoAspectRatioFilterTypeSchema)
          .nullable()
          .meta({ description: 'Search for videos by specific aspect ratios.' })
          .exactOptional(),
        collection_codes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Provides filtering by collection code.' })
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        compositions: z
          .array(CompositionsFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on video composition.' })
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        editorial_video_types: z
          .array(EditorialVideoTypeSchema)
          .nullable()
          .meta({ description: 'Allows filtering by types of video.' })
          .exactOptional(),
        fields: z
          .array(EditorialVideosFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          })
          .exactOptional(),
        format_available: VideoFormatsRequestSchema.exactOptional(),
        frame_rates: z
          .array(VideoFrameRatesSchema)
          .nullable()
          .meta({ description: 'Provides filtering by video frame rate (frames/second).' })
          .exactOptional(),
        image_techniques: z
          .array(ImageTechniquesFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on image technique.' })
          .exactOptional(),
        include_related_searches: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
          })
          .exactOptional(),
        min_clip_length: z
          .int32()
          .default(0)
          .meta({ description: 'Provides filtering by minimum length of video clip, in seconds' })
          .exactOptional(),
        max_clip_length: z
          .int32()
          .default(0)
          .meta({ description: 'Provides filtering by maximum length of video clip, in seconds' })
          .exactOptional(),
        orientations: z
          .array(VideoOrientationRequestSchema)
          .nullable()
          .meta({ description: 'Return only videos with selected orientations.' })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Free-text search query.' })
          .exactOptional(),
        sort_order: SortOrderSchema.exactOptional(),
        specific_people: z
          .array(z.string())
          .nullable()
          .meta({ description: "Allows filtering by specific peoples' names." })
          .exactOptional(),
        release_status: ReleaseStatusSchema.exactOptional(),
        facet_fields: z
          .array(EditorialVideoSearchFacetsFieldsSchema)
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          })
          .exactOptional(),
        include_facets: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          })
          .exactOptional(),
        facet_max_count: z
          .int32()
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        viewpoints: z
          .array(ViewpointsFilterTypeSchema)
          .nullable()
          .meta({ description: 'Filter based on viewpoint.' })
          .exactOptional(),
      }),
    )
    .output(EditorialVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3UsageBatchesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .nullable()
          .meta({ description: 'Specifies a unique batch transaction id to identify the report.' }),
        asset_usages: z
          .array(AssetUsageSchema)
          .nullable()
          .meta({
            description:
              'Identifies the list of asset id, usage count and date of usage combinations to record.',
          })
          .exactOptional(),
      }),
    )
    .output(ReportUsageBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Videos: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
          })
          .exactOptional(),
        fields: z
          .array(VideoDetailFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description: 'A video id. For more than one video please use the /v3/video endpoint.',
          }),
        fields: z
          .array(VideoDetailFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdDownloadhistory: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'A video id.' }),
        company_downloads: z
          .boolean()
          .meta({
            description:
              'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    )
    .output(AssetDownloadHistoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdSameSeries: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Identifies an existing video' }),
        fields: z
          .array(AssociatedVideoDetailFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdSimilar: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'A video id.' }),
        fields: z
          .array(AssociatedVideoDetailFieldValuesSchema)
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .int32()
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
