import { describe, test, expect } from '@jest/globals';
import { GalleryInfo, RawGalleryInfoData } from '../src';
import '../tests/setup';


describe('GalleryInfo', () => {
  test('fetches gallery info correctly', async () => {
    const galleryInfo = await global.client.hitomi.getGalleryInfo({ id: 19504 });

    expect(galleryInfo.tags[0].female).toBe(true);
    expect(galleryInfo.date).toBeInstanceOf(Date);
    expect(galleryInfo.datepublished).toBeInstanceOf(Date);
  }, 30000);

  test('handles an optional nhentaigalleryid', () => {
    const data: RawGalleryInfoData = {
      id: 19504,
      date: '2023-08-12T10:10:00',
      galleryurl: '/galleries/19504.html',
      japanese_title: null,
      language_localname: 'English',
      language_url: '/index-english.html',
      language: 'english',
      title: 'Sample',
      type: 'manga',
      video: null,
      videofilename: null,
      blocked: false,
      datepublished: null,
      artists: [],
      characters: [],
      files: [],
      groups: [],
      languages: [],
      parodys: [],
      related: [],
      scene_indexes: [],
      tags: [],
    };

    expect(new GalleryInfo(data).nhentaigalleryid).toBeNull();
    expect(new GalleryInfo({ ...data, nhentaigalleryid: null }).nhentaigalleryid).toBeNull();
    const galleryInfo = new GalleryInfo({ ...data, nhentaigalleryid: 467613 });
    expect(galleryInfo.id).toBe(19504);
    expect(galleryInfo.nhentaigalleryid).toBe(467613);
  });
});
