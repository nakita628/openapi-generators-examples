import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getDlnaProfileInfos = os
  .route({
    method: 'GET',
    path: '/Dlna/ProfileInfos',
    tags: ['Dlna'],
    summary: 'Get profile infos.',
    successDescription: 'Device profile infos returned.',
  })
  .output(v.array(DeviceProfileInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaProfiles = os
  .route({
    method: 'POST',
    path: '/Dlna/Profiles',
    tags: ['Dlna'],
    summary: 'Creates a profile.',
    successStatus: 204,
    successDescription: 'Device profile created.',
  })
  .input(DeviceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaProfilesDefault = os
  .route({
    method: 'GET',
    path: '/Dlna/Profiles/Default',
    tags: ['Dlna'],
    summary: 'Gets the default profile.',
    successDescription: 'Default device profile returned.',
  })
  .output(DeviceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaProfilesProfileId = os
  .route({
    method: 'GET',
    path: '/Dlna/Profiles/{profileId}',
    tags: ['Dlna'],
    summary: 'Gets a single profile.',
    successDescription: 'Device profile returned.',
  })
  .input(v.object({ profileId: v.pipe(v.string(), v.description('Profile Id.')) }))
  .output(DeviceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaProfilesProfileId = os
  .route({
    method: 'POST',
    path: '/Dlna/Profiles/{profileId}',
    tags: ['Dlna'],
    summary: 'Updates a profile.',
    successStatus: 204,
    successDescription: 'Device profile updated.',
  })
  .input(
    v.object({
      profileId: v.pipe(v.string(), v.description('Profile id.')),
      AlbumArtPn: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the AlbumArtPn.')),
      ),
      CodecProfiles: v.optional(
        v.pipe(
          v.nullable(v.array(CodecProfileSchema)),
          v.description('Gets or sets the CodecProfiles.'),
        ),
      ),
      ContainerProfiles: v.optional(
        v.pipe(
          v.nullable(v.array(ContainerProfileSchema)),
          v.description('Gets or sets the ContainerProfiles.'),
        ),
      ),
      DirectPlayProfiles: v.optional(
        v.pipe(
          v.nullable(v.array(DirectPlayProfileSchema)),
          v.description('Gets or sets the direct play profiles.'),
        ),
      ),
      EnableAlbumArtInDidl: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableAlbumArtInDidl.'),
        ),
      ),
      EnableMSMediaReceiverRegistrar: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.'),
        ),
      ),
      EnableSingleAlbumArtLimit: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableSingleAlbumArtLimit.'),
        ),
      ),
      EnableSingleSubtitleLimit: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether EnableSingleSubtitleLimit.'),
        ),
      ),
      FriendlyName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the FriendlyName.')),
      ),
      Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the Id.'))),
      Identification: v.optional(DeviceIdentificationSchema),
      IgnoreTranscodeByteRangeRequests: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
          ),
        ),
      ),
      Manufacturer: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the Manufacturer.')),
      ),
      ManufacturerUrl: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the ManufacturerUrl.')),
      ),
      MaxAlbumArtHeight: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the MaxAlbumArtHeight.'),
        ),
      ),
      MaxAlbumArtWidth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the MaxAlbumArtWidth.'),
        ),
      ),
      MaxIconHeight: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxIconHeight.'),
        ),
      ),
      MaxIconWidth: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxIconWidth.'),
        ),
      ),
      MaxStaticBitrate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxStaticBitrate.'),
        ),
      ),
      MaxStaticMusicBitrate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxStaticMusicBitrate.'),
        ),
      ),
      MaxStreamingBitrate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MaxStreamingBitrate.'),
        ),
      ),
      ModelDescription: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelDescription.')),
      ),
      ModelName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelName.')),
      ),
      ModelNumber: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelNumber.')),
      ),
      ModelUrl: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the ModelUrl.')),
      ),
      MusicStreamingTranscodingBitrate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the MusicStreamingTranscodingBitrate.'),
        ),
      ),
      Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the Name.'))),
      ProtocolInfo: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the ProtocolInfo.')),
      ),
      RequiresPlainFolders: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether RequiresPlainFolders.'),
        ),
      ),
      RequiresPlainVideoItems: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether RequiresPlainVideoItems.'),
        ),
      ),
      ResponseProfiles: v.optional(
        v.pipe(
          v.nullable(v.array(ResponseProfileSchema)),
          v.description('Gets or sets the ResponseProfiles.'),
        ),
      ),
      SerialNumber: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the SerialNumber.')),
      ),
      SonyAggregationFlags: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
          ),
        ),
      ),
      SubtitleProfiles: v.optional(
        v.pipe(
          v.nullable(v.array(SubtitleProfileSchema)),
          v.description('Gets or sets the SubtitleProfiles.'),
        ),
      ),
      SupportedMediaTypes: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the SupportedMediaTypes.')),
      ),
      TimelineOffsetSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the TimelineOffsetSeconds.'),
        ),
      ),
      TranscodingProfiles: v.optional(
        v.pipe(
          v.nullable(v.array(TranscodingProfileSchema)),
          v.description('Gets or sets the transcoding profiles.'),
        ),
      ),
      UserId: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the UserId.'))),
      XmlRootAttributes: v.optional(
        v.pipe(
          v.nullable(v.array(XmlAttributeSchema)),
          v.description('Gets or sets the XmlRootAttributes.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDlnaProfilesProfileId = os
  .route({
    method: 'DELETE',
    path: '/Dlna/Profiles/{profileId}',
    tags: ['Dlna'],
    summary: 'Deletes a profile.',
    successStatus: 204,
    successDescription: 'Device profile deleted.',
  })
  .input(v.object({ profileId: v.pipe(v.string(), v.description('Profile id.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaIconsFileName = os
  .route({
    method: 'GET',
    path: '/Dlna/icons/{fileName}',
    tags: ['DlnaServer'],
    summary: 'Gets a server icon.',
    successDescription: 'Request processed.',
  })
  .input(v.object({ fileName: v.pipe(v.string(), v.description('The icon filename.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManager = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManagerConnectionManager = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManagerConnectionManagerXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdConnectionManagerControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/ConnectionManager/Control',
    tags: ['DlnaServer'],
    summary: 'Process a connection manager control request.',
    successDescription: 'Request processed.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectory = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectoryContentDirectory = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectoryContentDirectoryXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdContentDirectoryControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/ContentDirectory/Control',
    tags: ['DlnaServer'],
    summary: 'Process a content directory control request.',
    successDescription: 'Request processed.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrar = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdMediaReceiverRegistrarControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/Control',
    tags: ['DlnaServer'],
    summary: 'Process a media receiver registrar control request.',
    successDescription: 'Request processed.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdDescription = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/description',
    tags: ['DlnaServer'],
    summary: 'Get Description Xml.',
    successDescription: 'Description xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdDescriptionXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/description.xml',
    tags: ['DlnaServer'],
    summary: 'Get Description Xml.',
    successDescription: 'Description xml returned.',
  })
  .input(v.object({ serverId: v.pipe(v.string(), v.description('Server UUID.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdIconsFileName = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/icons/{fileName}',
    tags: ['DlnaServer'],
    summary: 'Gets a server icon.',
    successDescription: 'Request processed.',
  })
  .input(
    v.object({
      serverId: v.pipe(v.string(), v.description('Server UUID.')),
      fileName: v.pipe(v.string(), v.description('The icon filename.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
