import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(DeviceProfileInfoSchema).array())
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
  .input(type({ profileId: type('string').describe('Profile Id.') }))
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
    type({
      profileId: type('string').describe('Profile id.'),
      'AlbumArtPn?': type('string | null').describe('Gets or sets the AlbumArtPn.'),
      'CodecProfiles?': type(type(CodecProfileSchema).array())
        .or('null')
        .describe('Gets or sets the CodecProfiles.'),
      'ContainerProfiles?': type(type(ContainerProfileSchema).array())
        .or('null')
        .describe('Gets or sets the ContainerProfiles.'),
      'DirectPlayProfiles?': type(type(DirectPlayProfileSchema).array())
        .or('null')
        .describe('Gets or sets the direct play profiles.'),
      'EnableAlbumArtInDidl?': type('boolean').describe(
        'Gets or sets a value indicating whether EnableAlbumArtInDidl.',
      ),
      'EnableMSMediaReceiverRegistrar?': type('boolean').describe(
        'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
      ),
      'EnableSingleAlbumArtLimit?': type('boolean').describe(
        'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
      ),
      'EnableSingleSubtitleLimit?': type('boolean').describe(
        'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
      ),
      'FriendlyName?': type('string | null').describe('Gets or sets the FriendlyName.'),
      'Id?': type('string | null').describe('Gets or sets the Id.'),
      'Identification?': DeviceIdentificationSchema,
      'IgnoreTranscodeByteRangeRequests?': type('boolean').describe(
        'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
      ),
      'Manufacturer?': type('string | null').describe('Gets or sets the Manufacturer.'),
      'ManufacturerUrl?': type('string | null').describe('Gets or sets the ManufacturerUrl.'),
      'MaxAlbumArtHeight?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the MaxAlbumArtHeight.'),
      'MaxAlbumArtWidth?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the MaxAlbumArtWidth.'),
      'MaxIconHeight?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the MaxIconHeight.'),
      'MaxIconWidth?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the MaxIconWidth.'),
      'MaxStaticBitrate?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the MaxStaticBitrate.'),
      'MaxStaticMusicBitrate?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the MaxStaticMusicBitrate.'),
      'MaxStreamingBitrate?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the MaxStreamingBitrate.'),
      'ModelDescription?': type('string | null').describe('Gets or sets the ModelDescription.'),
      'ModelName?': type('string | null').describe('Gets or sets the ModelName.'),
      'ModelNumber?': type('string | null').describe('Gets or sets the ModelNumber.'),
      'ModelUrl?': type('string | null').describe('Gets or sets the ModelUrl.'),
      'MusicStreamingTranscodingBitrate?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the MusicStreamingTranscodingBitrate.'),
      'Name?': type('string | null').describe('Gets or sets the Name.'),
      'ProtocolInfo?': type('string | null').describe('Gets or sets the ProtocolInfo.'),
      'RequiresPlainFolders?': type('boolean').describe(
        'Gets or sets a value indicating whether RequiresPlainFolders.',
      ),
      'RequiresPlainVideoItems?': type('boolean').describe(
        'Gets or sets a value indicating whether RequiresPlainVideoItems.',
      ),
      'ResponseProfiles?': type(type(ResponseProfileSchema).array())
        .or('null')
        .describe('Gets or sets the ResponseProfiles.'),
      'SerialNumber?': type('string | null').describe('Gets or sets the SerialNumber.'),
      'SonyAggregationFlags?': type('string | null').describe(
        'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
      ),
      'SubtitleProfiles?': type(type(SubtitleProfileSchema).array())
        .or('null')
        .describe('Gets or sets the SubtitleProfiles.'),
      'SupportedMediaTypes?': type('string | null').describe(
        'Gets or sets the SupportedMediaTypes.',
      ),
      'TimelineOffsetSeconds?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the TimelineOffsetSeconds.'),
      'TranscodingProfiles?': type(type(TranscodingProfileSchema).array())
        .or('null')
        .describe('Gets or sets the transcoding profiles.'),
      'UserId?': type('string | null').describe('Gets or sets the UserId.'),
      'XmlRootAttributes?': type(type(XmlAttributeSchema).array())
        .or('null')
        .describe('Gets or sets the XmlRootAttributes.'),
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
  .input(type({ profileId: type('string').describe('Profile id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaIconsFileName = os
  .route({
    method: 'GET',
    path: '/Dlna/icons/{fileName}',
    tags: ['DlnaServer'],
    summary: 'Gets a server icon.',
    successDescription: 'Request processed.',
  })
  .input(type({ fileName: type('string').describe('The icon filename.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManager = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManagerConnectionManager = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdConnectionManagerConnectionManagerXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdConnectionManagerControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/ConnectionManager/Control',
    tags: ['DlnaServer'],
    summary: 'Process a connection manager control request.',
    successDescription: 'Request processed.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectory = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectoryContentDirectory = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdContentDirectoryContentDirectoryXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna content directory xml.',
    successDescription: 'Dlna content directory returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdContentDirectoryControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/ContentDirectory/Control',
    tags: ['DlnaServer'],
    summary: 'Process a content directory control request.',
    successDescription: 'Request processed.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrar = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDlnaServerIdMediaReceiverRegistrarControl = os
  .route({
    method: 'POST',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/Control',
    tags: ['DlnaServer'],
    summary: 'Process a media receiver registrar control request.',
    successDescription: 'Request processed.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    tags: ['DlnaServer'],
    summary: 'Gets Dlna media receiver registrar xml.',
    successDescription: 'Dlna media receiver registrar xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdDescription = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/description',
    tags: ['DlnaServer'],
    summary: 'Get Description Xml.',
    successDescription: 'Description xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDlnaServerIdDescriptionXml = os
  .route({
    method: 'GET',
    path: '/Dlna/{serverId}/description.xml',
    tags: ['DlnaServer'],
    summary: 'Get Description Xml.',
    successDescription: 'Description xml returned.',
  })
  .input(type({ serverId: type('string').describe('Server UUID.') }))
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
    type({
      serverId: type('string').describe('Server UUID.'),
      fileName: type('string').describe('The icon filename.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
