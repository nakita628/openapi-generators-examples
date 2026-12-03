import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CodecProfileSchema,
  ContainerProfileSchema,
  DeviceIdentificationSchema,
  DeviceProfileInfoSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  ResponseProfileSchema,
  SubtitleProfileSchema,
  TranscodingProfileSchema,
  XmlAttributeSchema,
} from '../components'

const t = initTRPC.create()

export const DlnaRouter = t.router({
  getDlnaProfileInfos: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DeviceProfileInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaProfilesDefault: t.procedure
    .output(Schema.toStandardSchemaV1(DeviceProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile Id.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({ description: 'Profile id.' }),
          AlbumArtPn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the AlbumArtPn.' }),
          ),
          CodecProfiles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CodecProfileSchema)).annotate({
              description: 'Gets or sets the CodecProfiles.',
            }),
          ),
          ContainerProfiles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ContainerProfileSchema)).annotate({
              description: 'Gets or sets the ContainerProfiles.',
            }),
          ),
          DirectPlayProfiles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(DirectPlayProfileSchema)).annotate({
              description: 'Gets or sets the direct play profiles.',
            }),
          ),
          EnableAlbumArtInDidl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether EnableAlbumArtInDidl.',
            }),
          ),
          EnableMSMediaReceiverRegistrar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
            }),
          ),
          EnableSingleAlbumArtLimit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
            }),
          ),
          EnableSingleSubtitleLimit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
            }),
          ),
          FriendlyName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the FriendlyName.',
            }),
          ),
          Id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the Id.' }),
          ),
          Identification: Schema.optionalKey(DeviceIdentificationSchema),
          IgnoreTranscodeByteRangeRequests: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
            }),
          ),
          Manufacturer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the Manufacturer.',
            }),
          ),
          ManufacturerUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the ManufacturerUrl.',
            }),
          ),
          MaxAlbumArtHeight: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the MaxAlbumArtHeight.',
            }),
          ),
          MaxAlbumArtWidth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the MaxAlbumArtWidth.',
            }),
          ),
          MaxIconHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the MaxIconHeight.',
            }),
          ),
          MaxIconWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the MaxIconWidth.',
            }),
          ),
          MaxStaticBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the MaxStaticBitrate.',
            }),
          ),
          MaxStaticMusicBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the MaxStaticMusicBitrate.',
            }),
          ),
          MaxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the MaxStreamingBitrate.',
            }),
          ),
          ModelDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the ModelDescription.',
            }),
          ),
          ModelName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ModelName.' }),
          ),
          ModelNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ModelNumber.' }),
          ),
          ModelUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ModelUrl.' }),
          ),
          MusicStreamingTranscodingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the MusicStreamingTranscodingBitrate.',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the Name.' }),
          ),
          ProtocolInfo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the ProtocolInfo.',
            }),
          ),
          RequiresPlainFolders: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether RequiresPlainFolders.',
            }),
          ),
          RequiresPlainVideoItems: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether RequiresPlainVideoItems.',
            }),
          ),
          ResponseProfiles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ResponseProfileSchema)).annotate({
              description: 'Gets or sets the ResponseProfiles.',
            }),
          ),
          SerialNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the SerialNumber.',
            }),
          ),
          SonyAggregationFlags: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
            }),
          ),
          SubtitleProfiles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SubtitleProfileSchema)).annotate({
              description: 'Gets or sets the SubtitleProfiles.',
            }),
          ),
          SupportedMediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the SupportedMediaTypes.',
            }),
          ),
          TimelineOffsetSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the TimelineOffsetSeconds.',
            }),
          ),
          TranscodingProfiles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(TranscodingProfileSchema)).annotate({
              description: 'Gets or sets the transcoding profiles.',
            }),
          ),
          UserId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the UserId.' }),
          ),
          XmlRootAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(XmlAttributeSchema)).annotate({
              description: 'Gets or sets the XmlRootAttributes.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDlnaProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile id.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaIconsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fileName: Schema.String.annotate({ description: 'The icon filename.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManager: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManager: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManagerXml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdConnectionManagerControl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectoryXml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdContentDirectoryControl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdMediaReceiverRegistrarControl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescriptionXml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdIconsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverId: Schema.String.annotate({ description: 'Server UUID.' }),
          fileName: Schema.String.annotate({ description: 'The icon filename.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
