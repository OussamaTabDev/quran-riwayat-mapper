// MAP_LOADERS_START
const mapLoaders = {
  'albazzi-aldoori': () => import('../data/maps/albazzi_aldoori_map.json', { with: { type: 'json' } }),
  'albazzi-alsosi': () => import('../data/maps/albazzi_alsosi_map.json', { with: { type: 'json' } }),
  'albazzi-dourikisai': () => import('../data/maps/albazzi_douri_kisai_map.json', { with: { type: 'json' } }),
  'albazzi-hafs': () => import('../data/maps/albazzi_hafs_map.json', { with: { type: 'json' } }),
  'albazzi-harith': () => import('../data/maps/albazzi_harith_map.json', { with: { type: 'json' } }),
  'albazzi-hisham': () => import('../data/maps/albazzi_hisham_map.json', { with: { type: 'json' } }),
  'albazzi-ibndhakwan': () => import('../data/maps/albazzi_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'albazzi-ibnjammaz': () => import('../data/maps/albazzi_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'albazzi-idris': () => import('../data/maps/albazzi_idris_map.json', { with: { type: 'json' } }),
  'albazzi-ishaq': () => import('../data/maps/albazzi_ishaq_map.json', { with: { type: 'json' } }),
  'albazzi-khalafhamzah': () => import('../data/maps/albazzi_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'albazzi-khallad': () => import('../data/maps/albazzi_khallad_map.json', { with: { type: 'json' } }),
  'albazzi-qaloon': () => import('../data/maps/albazzi_qaloon_map.json', { with: { type: 'json' } }),
  'albazzi-qumbul': () => import('../data/maps/albazzi_qumbul_map.json', { with: { type: 'json' } }),
  'albazzi-rawh': () => import('../data/maps/albazzi_rawh_map.json', { with: { type: 'json' } }),
  'albazzi-ruways': () => import('../data/maps/albazzi_ruways_map.json', { with: { type: 'json' } }),
  'albazzi-shouba': () => import('../data/maps/albazzi_shouba_map.json', { with: { type: 'json' } }),
  'albazzi-wardan': () => import('../data/maps/albazzi_wardan_map.json', { with: { type: 'json' } }),
  'albazzi-warsh': () => import('../data/maps/albazzi_warsh_map.json', { with: { type: 'json' } }),
  'aldoori-albazzi': () => import('../data/maps/aldoori_albazzi_map.json', { with: { type: 'json' } }),
  'aldoori-alsosi': () => import('../data/maps/aldoori_alsosi_map.json', { with: { type: 'json' } }),
  'aldoori-dourikisai': () => import('../data/maps/aldoori_douri_kisai_map.json', { with: { type: 'json' } }),
  'aldoori-hafs': () => import('../data/maps/aldoori_hafs_map.json', { with: { type: 'json' } }),
  'aldoori-harith': () => import('../data/maps/aldoori_harith_map.json', { with: { type: 'json' } }),
  'aldoori-hisham': () => import('../data/maps/aldoori_hisham_map.json', { with: { type: 'json' } }),
  'aldoori-ibndhakwan': () => import('../data/maps/aldoori_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'aldoori-ibnjammaz': () => import('../data/maps/aldoori_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'aldoori-idris': () => import('../data/maps/aldoori_idris_map.json', { with: { type: 'json' } }),
  'aldoori-ishaq': () => import('../data/maps/aldoori_ishaq_map.json', { with: { type: 'json' } }),
  'aldoori-khalafhamzah': () => import('../data/maps/aldoori_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'aldoori-khallad': () => import('../data/maps/aldoori_khallad_map.json', { with: { type: 'json' } }),
  'aldoori-qaloon': () => import('../data/maps/aldoori_qaloon_map.json', { with: { type: 'json' } }),
  'aldoori-qumbul': () => import('../data/maps/aldoori_qumbul_map.json', { with: { type: 'json' } }),
  'aldoori-rawh': () => import('../data/maps/aldoori_rawh_map.json', { with: { type: 'json' } }),
  'aldoori-ruways': () => import('../data/maps/aldoori_ruways_map.json', { with: { type: 'json' } }),
  'aldoori-shouba': () => import('../data/maps/aldoori_shouba_map.json', { with: { type: 'json' } }),
  'aldoori-wardan': () => import('../data/maps/aldoori_wardan_map.json', { with: { type: 'json' } }),
  'aldoori-warsh': () => import('../data/maps/aldoori_warsh_map.json', { with: { type: 'json' } }),
  'alsosi-albazzi': () => import('../data/maps/alsosi_albazzi_map.json', { with: { type: 'json' } }),
  'alsosi-aldoori': () => import('../data/maps/alsosi_aldoori_map.json', { with: { type: 'json' } }),
  'alsosi-dourikisai': () => import('../data/maps/alsosi_douri_kisai_map.json', { with: { type: 'json' } }),
  'alsosi-hafs': () => import('../data/maps/alsosi_hafs_map.json', { with: { type: 'json' } }),
  'alsosi-harith': () => import('../data/maps/alsosi_harith_map.json', { with: { type: 'json' } }),
  'alsosi-hisham': () => import('../data/maps/alsosi_hisham_map.json', { with: { type: 'json' } }),
  'alsosi-ibndhakwan': () => import('../data/maps/alsosi_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'alsosi-ibnjammaz': () => import('../data/maps/alsosi_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'alsosi-idris': () => import('../data/maps/alsosi_idris_map.json', { with: { type: 'json' } }),
  'alsosi-ishaq': () => import('../data/maps/alsosi_ishaq_map.json', { with: { type: 'json' } }),
  'alsosi-khalafhamzah': () => import('../data/maps/alsosi_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'alsosi-khallad': () => import('../data/maps/alsosi_khallad_map.json', { with: { type: 'json' } }),
  'alsosi-qaloon': () => import('../data/maps/alsosi_qaloon_map.json', { with: { type: 'json' } }),
  'alsosi-qumbul': () => import('../data/maps/alsosi_qumbul_map.json', { with: { type: 'json' } }),
  'alsosi-rawh': () => import('../data/maps/alsosi_rawh_map.json', { with: { type: 'json' } }),
  'alsosi-ruways': () => import('../data/maps/alsosi_ruways_map.json', { with: { type: 'json' } }),
  'alsosi-shouba': () => import('../data/maps/alsosi_shouba_map.json', { with: { type: 'json' } }),
  'alsosi-wardan': () => import('../data/maps/alsosi_wardan_map.json', { with: { type: 'json' } }),
  'alsosi-warsh': () => import('../data/maps/alsosi_warsh_map.json', { with: { type: 'json' } }),
  'dourikisai-albazzi': () => import('../data/maps/douri_kisai_albazzi_map.json', { with: { type: 'json' } }),
  'dourikisai-aldoori': () => import('../data/maps/douri_kisai_aldoori_map.json', { with: { type: 'json' } }),
  'dourikisai-alsosi': () => import('../data/maps/douri_kisai_alsosi_map.json', { with: { type: 'json' } }),
  'dourikisai-hafs': () => import('../data/maps/douri_kisai_hafs_map.json', { with: { type: 'json' } }),
  'dourikisai-harith': () => import('../data/maps/douri_kisai_harith_map.json', { with: { type: 'json' } }),
  'dourikisai-hisham': () => import('../data/maps/douri_kisai_hisham_map.json', { with: { type: 'json' } }),
  'dourikisai-ibndhakwan': () => import('../data/maps/douri_kisai_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'dourikisai-ibnjammaz': () => import('../data/maps/douri_kisai_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'dourikisai-idris': () => import('../data/maps/douri_kisai_idris_map.json', { with: { type: 'json' } }),
  'dourikisai-ishaq': () => import('../data/maps/douri_kisai_ishaq_map.json', { with: { type: 'json' } }),
  'dourikisai-khalafhamzah': () => import('../data/maps/douri_kisai_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'dourikisai-khallad': () => import('../data/maps/douri_kisai_khallad_map.json', { with: { type: 'json' } }),
  'dourikisai-qaloon': () => import('../data/maps/douri_kisai_qaloon_map.json', { with: { type: 'json' } }),
  'dourikisai-qumbul': () => import('../data/maps/douri_kisai_qumbul_map.json', { with: { type: 'json' } }),
  'dourikisai-rawh': () => import('../data/maps/douri_kisai_rawh_map.json', { with: { type: 'json' } }),
  'dourikisai-ruways': () => import('../data/maps/douri_kisai_ruways_map.json', { with: { type: 'json' } }),
  'dourikisai-shouba': () => import('../data/maps/douri_kisai_shouba_map.json', { with: { type: 'json' } }),
  'dourikisai-wardan': () => import('../data/maps/douri_kisai_wardan_map.json', { with: { type: 'json' } }),
  'dourikisai-warsh': () => import('../data/maps/douri_kisai_warsh_map.json', { with: { type: 'json' } }),
  'hafs-albazzi': () => import('../data/maps/hafs_albazzi_map.json', { with: { type: 'json' } }),
  'hafs-aldoori': () => import('../data/maps/hafs_aldoori_map.json', { with: { type: 'json' } }),
  'hafs-alsosi': () => import('../data/maps/hafs_alsosi_map.json', { with: { type: 'json' } }),
  'hafs-dourikisai': () => import('../data/maps/hafs_douri_kisai_map.json', { with: { type: 'json' } }),
  'hafs-harith': () => import('../data/maps/hafs_harith_map.json', { with: { type: 'json' } }),
  'hafs-hisham': () => import('../data/maps/hafs_hisham_map.json', { with: { type: 'json' } }),
  'hafs-ibndhakwan': () => import('../data/maps/hafs_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'hafs-ibnjammaz': () => import('../data/maps/hafs_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'hafs-idris': () => import('../data/maps/hafs_idris_map.json', { with: { type: 'json' } }),
  'hafs-ishaq': () => import('../data/maps/hafs_ishaq_map.json', { with: { type: 'json' } }),
  'hafs-khalafhamzah': () => import('../data/maps/hafs_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'hafs-khallad': () => import('../data/maps/hafs_khallad_map.json', { with: { type: 'json' } }),
  'hafs-qaloon': () => import('../data/maps/hafs_qaloon_map.json', { with: { type: 'json' } }),
  'hafs-qumbul': () => import('../data/maps/hafs_qumbul_map.json', { with: { type: 'json' } }),
  'hafs-rawh': () => import('../data/maps/hafs_rawh_map.json', { with: { type: 'json' } }),
  'hafs-ruways': () => import('../data/maps/hafs_ruways_map.json', { with: { type: 'json' } }),
  'hafs-shouba': () => import('../data/maps/hafs_shouba_map.json', { with: { type: 'json' } }),
  'hafs-wardan': () => import('../data/maps/hafs_wardan_map.json', { with: { type: 'json' } }),
  'hafs-warsh': () => import('../data/maps/hafs_warsh_map.json', { with: { type: 'json' } }),
  'harith-albazzi': () => import('../data/maps/harith_albazzi_map.json', { with: { type: 'json' } }),
  'harith-aldoori': () => import('../data/maps/harith_aldoori_map.json', { with: { type: 'json' } }),
  'harith-alsosi': () => import('../data/maps/harith_alsosi_map.json', { with: { type: 'json' } }),
  'harith-dourikisai': () => import('../data/maps/harith_douri_kisai_map.json', { with: { type: 'json' } }),
  'harith-hafs': () => import('../data/maps/harith_hafs_map.json', { with: { type: 'json' } }),
  'harith-hisham': () => import('../data/maps/harith_hisham_map.json', { with: { type: 'json' } }),
  'harith-ibndhakwan': () => import('../data/maps/harith_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'harith-ibnjammaz': () => import('../data/maps/harith_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'harith-idris': () => import('../data/maps/harith_idris_map.json', { with: { type: 'json' } }),
  'harith-ishaq': () => import('../data/maps/harith_ishaq_map.json', { with: { type: 'json' } }),
  'harith-khalafhamzah': () => import('../data/maps/harith_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'harith-khallad': () => import('../data/maps/harith_khallad_map.json', { with: { type: 'json' } }),
  'harith-qaloon': () => import('../data/maps/harith_qaloon_map.json', { with: { type: 'json' } }),
  'harith-qumbul': () => import('../data/maps/harith_qumbul_map.json', { with: { type: 'json' } }),
  'harith-rawh': () => import('../data/maps/harith_rawh_map.json', { with: { type: 'json' } }),
  'harith-ruways': () => import('../data/maps/harith_ruways_map.json', { with: { type: 'json' } }),
  'harith-shouba': () => import('../data/maps/harith_shouba_map.json', { with: { type: 'json' } }),
  'harith-wardan': () => import('../data/maps/harith_wardan_map.json', { with: { type: 'json' } }),
  'harith-warsh': () => import('../data/maps/harith_warsh_map.json', { with: { type: 'json' } }),
  'hisham-albazzi': () => import('../data/maps/hisham_albazzi_map.json', { with: { type: 'json' } }),
  'hisham-aldoori': () => import('../data/maps/hisham_aldoori_map.json', { with: { type: 'json' } }),
  'hisham-alsosi': () => import('../data/maps/hisham_alsosi_map.json', { with: { type: 'json' } }),
  'hisham-dourikisai': () => import('../data/maps/hisham_douri_kisai_map.json', { with: { type: 'json' } }),
  'hisham-hafs': () => import('../data/maps/hisham_hafs_map.json', { with: { type: 'json' } }),
  'hisham-harith': () => import('../data/maps/hisham_harith_map.json', { with: { type: 'json' } }),
  'hisham-ibndhakwan': () => import('../data/maps/hisham_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'hisham-ibnjammaz': () => import('../data/maps/hisham_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'hisham-idris': () => import('../data/maps/hisham_idris_map.json', { with: { type: 'json' } }),
  'hisham-ishaq': () => import('../data/maps/hisham_ishaq_map.json', { with: { type: 'json' } }),
  'hisham-khalafhamzah': () => import('../data/maps/hisham_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'hisham-khallad': () => import('../data/maps/hisham_khallad_map.json', { with: { type: 'json' } }),
  'hisham-qaloon': () => import('../data/maps/hisham_qaloon_map.json', { with: { type: 'json' } }),
  'hisham-qumbul': () => import('../data/maps/hisham_qumbul_map.json', { with: { type: 'json' } }),
  'hisham-rawh': () => import('../data/maps/hisham_rawh_map.json', { with: { type: 'json' } }),
  'hisham-ruways': () => import('../data/maps/hisham_ruways_map.json', { with: { type: 'json' } }),
  'hisham-shouba': () => import('../data/maps/hisham_shouba_map.json', { with: { type: 'json' } }),
  'hisham-wardan': () => import('../data/maps/hisham_wardan_map.json', { with: { type: 'json' } }),
  'hisham-warsh': () => import('../data/maps/hisham_warsh_map.json', { with: { type: 'json' } }),
  'ibndhakwan-albazzi': () => import('../data/maps/ibn_dhakwan_albazzi_map.json', { with: { type: 'json' } }),
  'ibndhakwan-aldoori': () => import('../data/maps/ibn_dhakwan_aldoori_map.json', { with: { type: 'json' } }),
  'ibndhakwan-alsosi': () => import('../data/maps/ibn_dhakwan_alsosi_map.json', { with: { type: 'json' } }),
  'ibndhakwan-dourikisai': () => import('../data/maps/ibn_dhakwan_douri_kisai_map.json', { with: { type: 'json' } }),
  'ibndhakwan-hafs': () => import('../data/maps/ibn_dhakwan_hafs_map.json', { with: { type: 'json' } }),
  'ibndhakwan-harith': () => import('../data/maps/ibn_dhakwan_harith_map.json', { with: { type: 'json' } }),
  'ibndhakwan-hisham': () => import('../data/maps/ibn_dhakwan_hisham_map.json', { with: { type: 'json' } }),
  'ibndhakwan-ibnjammaz': () => import('../data/maps/ibn_dhakwan_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'ibndhakwan-idris': () => import('../data/maps/ibn_dhakwan_idris_map.json', { with: { type: 'json' } }),
  'ibndhakwan-ishaq': () => import('../data/maps/ibn_dhakwan_ishaq_map.json', { with: { type: 'json' } }),
  'ibndhakwan-khalafhamzah': () => import('../data/maps/ibn_dhakwan_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'ibndhakwan-khallad': () => import('../data/maps/ibn_dhakwan_khallad_map.json', { with: { type: 'json' } }),
  'ibndhakwan-qaloon': () => import('../data/maps/ibn_dhakwan_qaloon_map.json', { with: { type: 'json' } }),
  'ibndhakwan-qumbul': () => import('../data/maps/ibn_dhakwan_qumbul_map.json', { with: { type: 'json' } }),
  'ibndhakwan-rawh': () => import('../data/maps/ibn_dhakwan_rawh_map.json', { with: { type: 'json' } }),
  'ibndhakwan-ruways': () => import('../data/maps/ibn_dhakwan_ruways_map.json', { with: { type: 'json' } }),
  'ibndhakwan-shouba': () => import('../data/maps/ibn_dhakwan_shouba_map.json', { with: { type: 'json' } }),
  'ibndhakwan-wardan': () => import('../data/maps/ibn_dhakwan_wardan_map.json', { with: { type: 'json' } }),
  'ibndhakwan-warsh': () => import('../data/maps/ibn_dhakwan_warsh_map.json', { with: { type: 'json' } }),
  'ibnjammaz-albazzi': () => import('../data/maps/ibn_jammaz_albazzi_map.json', { with: { type: 'json' } }),
  'ibnjammaz-aldoori': () => import('../data/maps/ibn_jammaz_aldoori_map.json', { with: { type: 'json' } }),
  'ibnjammaz-alsosi': () => import('../data/maps/ibn_jammaz_alsosi_map.json', { with: { type: 'json' } }),
  'ibnjammaz-dourikisai': () => import('../data/maps/ibn_jammaz_douri_kisai_map.json', { with: { type: 'json' } }),
  'ibnjammaz-hafs': () => import('../data/maps/ibn_jammaz_hafs_map.json', { with: { type: 'json' } }),
  'ibnjammaz-harith': () => import('../data/maps/ibn_jammaz_harith_map.json', { with: { type: 'json' } }),
  'ibnjammaz-hisham': () => import('../data/maps/ibn_jammaz_hisham_map.json', { with: { type: 'json' } }),
  'ibnjammaz-ibndhakwan': () => import('../data/maps/ibn_jammaz_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'ibnjammaz-idris': () => import('../data/maps/ibn_jammaz_idris_map.json', { with: { type: 'json' } }),
  'ibnjammaz-ishaq': () => import('../data/maps/ibn_jammaz_ishaq_map.json', { with: { type: 'json' } }),
  'ibnjammaz-khalafhamzah': () => import('../data/maps/ibn_jammaz_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'ibnjammaz-khallad': () => import('../data/maps/ibn_jammaz_khallad_map.json', { with: { type: 'json' } }),
  'ibnjammaz-qaloon': () => import('../data/maps/ibn_jammaz_qaloon_map.json', { with: { type: 'json' } }),
  'ibnjammaz-qumbul': () => import('../data/maps/ibn_jammaz_qumbul_map.json', { with: { type: 'json' } }),
  'ibnjammaz-rawh': () => import('../data/maps/ibn_jammaz_rawh_map.json', { with: { type: 'json' } }),
  'ibnjammaz-ruways': () => import('../data/maps/ibn_jammaz_ruways_map.json', { with: { type: 'json' } }),
  'ibnjammaz-shouba': () => import('../data/maps/ibn_jammaz_shouba_map.json', { with: { type: 'json' } }),
  'ibnjammaz-wardan': () => import('../data/maps/ibn_jammaz_wardan_map.json', { with: { type: 'json' } }),
  'ibnjammaz-warsh': () => import('../data/maps/ibn_jammaz_warsh_map.json', { with: { type: 'json' } }),
  'idris-albazzi': () => import('../data/maps/idris_albazzi_map.json', { with: { type: 'json' } }),
  'idris-aldoori': () => import('../data/maps/idris_aldoori_map.json', { with: { type: 'json' } }),
  'idris-alsosi': () => import('../data/maps/idris_alsosi_map.json', { with: { type: 'json' } }),
  'idris-dourikisai': () => import('../data/maps/idris_douri_kisai_map.json', { with: { type: 'json' } }),
  'idris-hafs': () => import('../data/maps/idris_hafs_map.json', { with: { type: 'json' } }),
  'idris-harith': () => import('../data/maps/idris_harith_map.json', { with: { type: 'json' } }),
  'idris-hisham': () => import('../data/maps/idris_hisham_map.json', { with: { type: 'json' } }),
  'idris-ibndhakwan': () => import('../data/maps/idris_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'idris-ibnjammaz': () => import('../data/maps/idris_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'idris-ishaq': () => import('../data/maps/idris_ishaq_map.json', { with: { type: 'json' } }),
  'idris-khalafhamzah': () => import('../data/maps/idris_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'idris-khallad': () => import('../data/maps/idris_khallad_map.json', { with: { type: 'json' } }),
  'idris-qaloon': () => import('../data/maps/idris_qaloon_map.json', { with: { type: 'json' } }),
  'idris-qumbul': () => import('../data/maps/idris_qumbul_map.json', { with: { type: 'json' } }),
  'idris-rawh': () => import('../data/maps/idris_rawh_map.json', { with: { type: 'json' } }),
  'idris-ruways': () => import('../data/maps/idris_ruways_map.json', { with: { type: 'json' } }),
  'idris-shouba': () => import('../data/maps/idris_shouba_map.json', { with: { type: 'json' } }),
  'idris-wardan': () => import('../data/maps/idris_wardan_map.json', { with: { type: 'json' } }),
  'idris-warsh': () => import('../data/maps/idris_warsh_map.json', { with: { type: 'json' } }),
  'ishaq-albazzi': () => import('../data/maps/ishaq_albazzi_map.json', { with: { type: 'json' } }),
  'ishaq-aldoori': () => import('../data/maps/ishaq_aldoori_map.json', { with: { type: 'json' } }),
  'ishaq-alsosi': () => import('../data/maps/ishaq_alsosi_map.json', { with: { type: 'json' } }),
  'ishaq-dourikisai': () => import('../data/maps/ishaq_douri_kisai_map.json', { with: { type: 'json' } }),
  'ishaq-hafs': () => import('../data/maps/ishaq_hafs_map.json', { with: { type: 'json' } }),
  'ishaq-harith': () => import('../data/maps/ishaq_harith_map.json', { with: { type: 'json' } }),
  'ishaq-hisham': () => import('../data/maps/ishaq_hisham_map.json', { with: { type: 'json' } }),
  'ishaq-ibndhakwan': () => import('../data/maps/ishaq_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'ishaq-ibnjammaz': () => import('../data/maps/ishaq_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'ishaq-idris': () => import('../data/maps/ishaq_idris_map.json', { with: { type: 'json' } }),
  'ishaq-khalafhamzah': () => import('../data/maps/ishaq_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'ishaq-khallad': () => import('../data/maps/ishaq_khallad_map.json', { with: { type: 'json' } }),
  'ishaq-qaloon': () => import('../data/maps/ishaq_qaloon_map.json', { with: { type: 'json' } }),
  'ishaq-qumbul': () => import('../data/maps/ishaq_qumbul_map.json', { with: { type: 'json' } }),
  'ishaq-rawh': () => import('../data/maps/ishaq_rawh_map.json', { with: { type: 'json' } }),
  'ishaq-ruways': () => import('../data/maps/ishaq_ruways_map.json', { with: { type: 'json' } }),
  'ishaq-shouba': () => import('../data/maps/ishaq_shouba_map.json', { with: { type: 'json' } }),
  'ishaq-wardan': () => import('../data/maps/ishaq_wardan_map.json', { with: { type: 'json' } }),
  'ishaq-warsh': () => import('../data/maps/ishaq_warsh_map.json', { with: { type: 'json' } }),
  'khalafhamzah-albazzi': () => import('../data/maps/khalaf_hamzah_albazzi_map.json', { with: { type: 'json' } }),
  'khalafhamzah-aldoori': () => import('../data/maps/khalaf_hamzah_aldoori_map.json', { with: { type: 'json' } }),
  'khalafhamzah-alsosi': () => import('../data/maps/khalaf_hamzah_alsosi_map.json', { with: { type: 'json' } }),
  'khalafhamzah-dourikisai': () => import('../data/maps/khalaf_hamzah_douri_kisai_map.json', { with: { type: 'json' } }),
  'khalafhamzah-hafs': () => import('../data/maps/khalaf_hamzah_hafs_map.json', { with: { type: 'json' } }),
  'khalafhamzah-harith': () => import('../data/maps/khalaf_hamzah_harith_map.json', { with: { type: 'json' } }),
  'khalafhamzah-hisham': () => import('../data/maps/khalaf_hamzah_hisham_map.json', { with: { type: 'json' } }),
  'khalafhamzah-ibndhakwan': () => import('../data/maps/khalaf_hamzah_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'khalafhamzah-ibnjammaz': () => import('../data/maps/khalaf_hamzah_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'khalafhamzah-idris': () => import('../data/maps/khalaf_hamzah_idris_map.json', { with: { type: 'json' } }),
  'khalafhamzah-ishaq': () => import('../data/maps/khalaf_hamzah_ishaq_map.json', { with: { type: 'json' } }),
  'khalafhamzah-khallad': () => import('../data/maps/khalaf_hamzah_khallad_map.json', { with: { type: 'json' } }),
  'khalafhamzah-qaloon': () => import('../data/maps/khalaf_hamzah_qaloon_map.json', { with: { type: 'json' } }),
  'khalafhamzah-qumbul': () => import('../data/maps/khalaf_hamzah_qumbul_map.json', { with: { type: 'json' } }),
  'khalafhamzah-rawh': () => import('../data/maps/khalaf_hamzah_rawh_map.json', { with: { type: 'json' } }),
  'khalafhamzah-ruways': () => import('../data/maps/khalaf_hamzah_ruways_map.json', { with: { type: 'json' } }),
  'khalafhamzah-shouba': () => import('../data/maps/khalaf_hamzah_shouba_map.json', { with: { type: 'json' } }),
  'khalafhamzah-wardan': () => import('../data/maps/khalaf_hamzah_wardan_map.json', { with: { type: 'json' } }),
  'khalafhamzah-warsh': () => import('../data/maps/khalaf_hamzah_warsh_map.json', { with: { type: 'json' } }),
  'khallad-albazzi': () => import('../data/maps/khallad_albazzi_map.json', { with: { type: 'json' } }),
  'khallad-aldoori': () => import('../data/maps/khallad_aldoori_map.json', { with: { type: 'json' } }),
  'khallad-alsosi': () => import('../data/maps/khallad_alsosi_map.json', { with: { type: 'json' } }),
  'khallad-dourikisai': () => import('../data/maps/khallad_douri_kisai_map.json', { with: { type: 'json' } }),
  'khallad-hafs': () => import('../data/maps/khallad_hafs_map.json', { with: { type: 'json' } }),
  'khallad-harith': () => import('../data/maps/khallad_harith_map.json', { with: { type: 'json' } }),
  'khallad-hisham': () => import('../data/maps/khallad_hisham_map.json', { with: { type: 'json' } }),
  'khallad-ibndhakwan': () => import('../data/maps/khallad_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'khallad-ibnjammaz': () => import('../data/maps/khallad_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'khallad-idris': () => import('../data/maps/khallad_idris_map.json', { with: { type: 'json' } }),
  'khallad-ishaq': () => import('../data/maps/khallad_ishaq_map.json', { with: { type: 'json' } }),
  'khallad-khalafhamzah': () => import('../data/maps/khallad_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'khallad-qaloon': () => import('../data/maps/khallad_qaloon_map.json', { with: { type: 'json' } }),
  'khallad-qumbul': () => import('../data/maps/khallad_qumbul_map.json', { with: { type: 'json' } }),
  'khallad-rawh': () => import('../data/maps/khallad_rawh_map.json', { with: { type: 'json' } }),
  'khallad-ruways': () => import('../data/maps/khallad_ruways_map.json', { with: { type: 'json' } }),
  'khallad-shouba': () => import('../data/maps/khallad_shouba_map.json', { with: { type: 'json' } }),
  'khallad-wardan': () => import('../data/maps/khallad_wardan_map.json', { with: { type: 'json' } }),
  'khallad-warsh': () => import('../data/maps/khallad_warsh_map.json', { with: { type: 'json' } }),
  'qaloon-albazzi': () => import('../data/maps/qaloon_albazzi_map.json', { with: { type: 'json' } }),
  'qaloon-aldoori': () => import('../data/maps/qaloon_aldoori_map.json', { with: { type: 'json' } }),
  'qaloon-alsosi': () => import('../data/maps/qaloon_alsosi_map.json', { with: { type: 'json' } }),
  'qaloon-dourikisai': () => import('../data/maps/qaloon_douri_kisai_map.json', { with: { type: 'json' } }),
  'qaloon-hafs': () => import('../data/maps/qaloon_hafs_map.json', { with: { type: 'json' } }),
  'qaloon-harith': () => import('../data/maps/qaloon_harith_map.json', { with: { type: 'json' } }),
  'qaloon-hisham': () => import('../data/maps/qaloon_hisham_map.json', { with: { type: 'json' } }),
  'qaloon-ibndhakwan': () => import('../data/maps/qaloon_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'qaloon-ibnjammaz': () => import('../data/maps/qaloon_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'qaloon-idris': () => import('../data/maps/qaloon_idris_map.json', { with: { type: 'json' } }),
  'qaloon-ishaq': () => import('../data/maps/qaloon_ishaq_map.json', { with: { type: 'json' } }),
  'qaloon-khalafhamzah': () => import('../data/maps/qaloon_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'qaloon-khallad': () => import('../data/maps/qaloon_khallad_map.json', { with: { type: 'json' } }),
  'qaloon-qumbul': () => import('../data/maps/qaloon_qumbul_map.json', { with: { type: 'json' } }),
  'qaloon-rawh': () => import('../data/maps/qaloon_rawh_map.json', { with: { type: 'json' } }),
  'qaloon-ruways': () => import('../data/maps/qaloon_ruways_map.json', { with: { type: 'json' } }),
  'qaloon-shouba': () => import('../data/maps/qaloon_shouba_map.json', { with: { type: 'json' } }),
  'qaloon-wardan': () => import('../data/maps/qaloon_wardan_map.json', { with: { type: 'json' } }),
  'qaloon-warsh': () => import('../data/maps/qaloon_warsh_map.json', { with: { type: 'json' } }),
  'qumbul-albazzi': () => import('../data/maps/qumbul_albazzi_map.json', { with: { type: 'json' } }),
  'qumbul-aldoori': () => import('../data/maps/qumbul_aldoori_map.json', { with: { type: 'json' } }),
  'qumbul-alsosi': () => import('../data/maps/qumbul_alsosi_map.json', { with: { type: 'json' } }),
  'qumbul-dourikisai': () => import('../data/maps/qumbul_douri_kisai_map.json', { with: { type: 'json' } }),
  'qumbul-hafs': () => import('../data/maps/qumbul_hafs_map.json', { with: { type: 'json' } }),
  'qumbul-harith': () => import('../data/maps/qumbul_harith_map.json', { with: { type: 'json' } }),
  'qumbul-hisham': () => import('../data/maps/qumbul_hisham_map.json', { with: { type: 'json' } }),
  'qumbul-ibndhakwan': () => import('../data/maps/qumbul_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'qumbul-ibnjammaz': () => import('../data/maps/qumbul_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'qumbul-idris': () => import('../data/maps/qumbul_idris_map.json', { with: { type: 'json' } }),
  'qumbul-ishaq': () => import('../data/maps/qumbul_ishaq_map.json', { with: { type: 'json' } }),
  'qumbul-khalafhamzah': () => import('../data/maps/qumbul_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'qumbul-khallad': () => import('../data/maps/qumbul_khallad_map.json', { with: { type: 'json' } }),
  'qumbul-qaloon': () => import('../data/maps/qumbul_qaloon_map.json', { with: { type: 'json' } }),
  'qumbul-rawh': () => import('../data/maps/qumbul_rawh_map.json', { with: { type: 'json' } }),
  'qumbul-ruways': () => import('../data/maps/qumbul_ruways_map.json', { with: { type: 'json' } }),
  'qumbul-shouba': () => import('../data/maps/qumbul_shouba_map.json', { with: { type: 'json' } }),
  'qumbul-wardan': () => import('../data/maps/qumbul_wardan_map.json', { with: { type: 'json' } }),
  'qumbul-warsh': () => import('../data/maps/qumbul_warsh_map.json', { with: { type: 'json' } }),
  'rawh-albazzi': () => import('../data/maps/rawh_albazzi_map.json', { with: { type: 'json' } }),
  'rawh-aldoori': () => import('../data/maps/rawh_aldoori_map.json', { with: { type: 'json' } }),
  'rawh-alsosi': () => import('../data/maps/rawh_alsosi_map.json', { with: { type: 'json' } }),
  'rawh-dourikisai': () => import('../data/maps/rawh_douri_kisai_map.json', { with: { type: 'json' } }),
  'rawh-hafs': () => import('../data/maps/rawh_hafs_map.json', { with: { type: 'json' } }),
  'rawh-harith': () => import('../data/maps/rawh_harith_map.json', { with: { type: 'json' } }),
  'rawh-hisham': () => import('../data/maps/rawh_hisham_map.json', { with: { type: 'json' } }),
  'rawh-ibndhakwan': () => import('../data/maps/rawh_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'rawh-ibnjammaz': () => import('../data/maps/rawh_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'rawh-idris': () => import('../data/maps/rawh_idris_map.json', { with: { type: 'json' } }),
  'rawh-ishaq': () => import('../data/maps/rawh_ishaq_map.json', { with: { type: 'json' } }),
  'rawh-khalafhamzah': () => import('../data/maps/rawh_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'rawh-khallad': () => import('../data/maps/rawh_khallad_map.json', { with: { type: 'json' } }),
  'rawh-qaloon': () => import('../data/maps/rawh_qaloon_map.json', { with: { type: 'json' } }),
  'rawh-qumbul': () => import('../data/maps/rawh_qumbul_map.json', { with: { type: 'json' } }),
  'rawh-ruways': () => import('../data/maps/rawh_ruways_map.json', { with: { type: 'json' } }),
  'rawh-shouba': () => import('../data/maps/rawh_shouba_map.json', { with: { type: 'json' } }),
  'rawh-wardan': () => import('../data/maps/rawh_wardan_map.json', { with: { type: 'json' } }),
  'rawh-warsh': () => import('../data/maps/rawh_warsh_map.json', { with: { type: 'json' } }),
  'ruways-albazzi': () => import('../data/maps/ruways_albazzi_map.json', { with: { type: 'json' } }),
  'ruways-aldoori': () => import('../data/maps/ruways_aldoori_map.json', { with: { type: 'json' } }),
  'ruways-alsosi': () => import('../data/maps/ruways_alsosi_map.json', { with: { type: 'json' } }),
  'ruways-dourikisai': () => import('../data/maps/ruways_douri_kisai_map.json', { with: { type: 'json' } }),
  'ruways-hafs': () => import('../data/maps/ruways_hafs_map.json', { with: { type: 'json' } }),
  'ruways-harith': () => import('../data/maps/ruways_harith_map.json', { with: { type: 'json' } }),
  'ruways-hisham': () => import('../data/maps/ruways_hisham_map.json', { with: { type: 'json' } }),
  'ruways-ibndhakwan': () => import('../data/maps/ruways_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'ruways-ibnjammaz': () => import('../data/maps/ruways_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'ruways-idris': () => import('../data/maps/ruways_idris_map.json', { with: { type: 'json' } }),
  'ruways-ishaq': () => import('../data/maps/ruways_ishaq_map.json', { with: { type: 'json' } }),
  'ruways-khalafhamzah': () => import('../data/maps/ruways_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'ruways-khallad': () => import('../data/maps/ruways_khallad_map.json', { with: { type: 'json' } }),
  'ruways-qaloon': () => import('../data/maps/ruways_qaloon_map.json', { with: { type: 'json' } }),
  'ruways-qumbul': () => import('../data/maps/ruways_qumbul_map.json', { with: { type: 'json' } }),
  'ruways-rawh': () => import('../data/maps/ruways_rawh_map.json', { with: { type: 'json' } }),
  'ruways-shouba': () => import('../data/maps/ruways_shouba_map.json', { with: { type: 'json' } }),
  'ruways-wardan': () => import('../data/maps/ruways_wardan_map.json', { with: { type: 'json' } }),
  'ruways-warsh': () => import('../data/maps/ruways_warsh_map.json', { with: { type: 'json' } }),
  'shouba-albazzi': () => import('../data/maps/shouba_albazzi_map.json', { with: { type: 'json' } }),
  'shouba-aldoori': () => import('../data/maps/shouba_aldoori_map.json', { with: { type: 'json' } }),
  'shouba-alsosi': () => import('../data/maps/shouba_alsosi_map.json', { with: { type: 'json' } }),
  'shouba-dourikisai': () => import('../data/maps/shouba_douri_kisai_map.json', { with: { type: 'json' } }),
  'shouba-hafs': () => import('../data/maps/shouba_hafs_map.json', { with: { type: 'json' } }),
  'shouba-harith': () => import('../data/maps/shouba_harith_map.json', { with: { type: 'json' } }),
  'shouba-hisham': () => import('../data/maps/shouba_hisham_map.json', { with: { type: 'json' } }),
  'shouba-ibndhakwan': () => import('../data/maps/shouba_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'shouba-ibnjammaz': () => import('../data/maps/shouba_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'shouba-idris': () => import('../data/maps/shouba_idris_map.json', { with: { type: 'json' } }),
  'shouba-ishaq': () => import('../data/maps/shouba_ishaq_map.json', { with: { type: 'json' } }),
  'shouba-khalafhamzah': () => import('../data/maps/shouba_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'shouba-khallad': () => import('../data/maps/shouba_khallad_map.json', { with: { type: 'json' } }),
  'shouba-qaloon': () => import('../data/maps/shouba_qaloon_map.json', { with: { type: 'json' } }),
  'shouba-qumbul': () => import('../data/maps/shouba_qumbul_map.json', { with: { type: 'json' } }),
  'shouba-rawh': () => import('../data/maps/shouba_rawh_map.json', { with: { type: 'json' } }),
  'shouba-ruways': () => import('../data/maps/shouba_ruways_map.json', { with: { type: 'json' } }),
  'shouba-wardan': () => import('../data/maps/shouba_wardan_map.json', { with: { type: 'json' } }),
  'shouba-warsh': () => import('../data/maps/shouba_warsh_map.json', { with: { type: 'json' } }),
  'wardan-albazzi': () => import('../data/maps/wardan_albazzi_map.json', { with: { type: 'json' } }),
  'wardan-aldoori': () => import('../data/maps/wardan_aldoori_map.json', { with: { type: 'json' } }),
  'wardan-alsosi': () => import('../data/maps/wardan_alsosi_map.json', { with: { type: 'json' } }),
  'wardan-dourikisai': () => import('../data/maps/wardan_douri_kisai_map.json', { with: { type: 'json' } }),
  'wardan-hafs': () => import('../data/maps/wardan_hafs_map.json', { with: { type: 'json' } }),
  'wardan-harith': () => import('../data/maps/wardan_harith_map.json', { with: { type: 'json' } }),
  'wardan-hisham': () => import('../data/maps/wardan_hisham_map.json', { with: { type: 'json' } }),
  'wardan-ibndhakwan': () => import('../data/maps/wardan_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'wardan-ibnjammaz': () => import('../data/maps/wardan_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'wardan-idris': () => import('../data/maps/wardan_idris_map.json', { with: { type: 'json' } }),
  'wardan-ishaq': () => import('../data/maps/wardan_ishaq_map.json', { with: { type: 'json' } }),
  'wardan-khalafhamzah': () => import('../data/maps/wardan_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'wardan-khallad': () => import('../data/maps/wardan_khallad_map.json', { with: { type: 'json' } }),
  'wardan-qaloon': () => import('../data/maps/wardan_qaloon_map.json', { with: { type: 'json' } }),
  'wardan-qumbul': () => import('../data/maps/wardan_qumbul_map.json', { with: { type: 'json' } }),
  'wardan-rawh': () => import('../data/maps/wardan_rawh_map.json', { with: { type: 'json' } }),
  'wardan-ruways': () => import('../data/maps/wardan_ruways_map.json', { with: { type: 'json' } }),
  'wardan-shouba': () => import('../data/maps/wardan_shouba_map.json', { with: { type: 'json' } }),
  'wardan-warsh': () => import('../data/maps/wardan_warsh_map.json', { with: { type: 'json' } }),
  'warsh-albazzi': () => import('../data/maps/warsh_albazzi_map.json', { with: { type: 'json' } }),
  'warsh-aldoori': () => import('../data/maps/warsh_aldoori_map.json', { with: { type: 'json' } }),
  'warsh-alsosi': () => import('../data/maps/warsh_alsosi_map.json', { with: { type: 'json' } }),
  'warsh-dourikisai': () => import('../data/maps/warsh_douri_kisai_map.json', { with: { type: 'json' } }),
  'warsh-hafs': () => import('../data/maps/warsh_hafs_map.json', { with: { type: 'json' } }),
  'warsh-harith': () => import('../data/maps/warsh_harith_map.json', { with: { type: 'json' } }),
  'warsh-hisham': () => import('../data/maps/warsh_hisham_map.json', { with: { type: 'json' } }),
  'warsh-ibndhakwan': () => import('../data/maps/warsh_ibn_dhakwan_map.json', { with: { type: 'json' } }),
  'warsh-ibnjammaz': () => import('../data/maps/warsh_ibn_jammaz_map.json', { with: { type: 'json' } }),
  'warsh-idris': () => import('../data/maps/warsh_idris_map.json', { with: { type: 'json' } }),
  'warsh-ishaq': () => import('../data/maps/warsh_ishaq_map.json', { with: { type: 'json' } }),
  'warsh-khalafhamzah': () => import('../data/maps/warsh_khalaf_hamzah_map.json', { with: { type: 'json' } }),
  'warsh-khallad': () => import('../data/maps/warsh_khallad_map.json', { with: { type: 'json' } }),
  'warsh-qaloon': () => import('../data/maps/warsh_qaloon_map.json', { with: { type: 'json' } }),
  'warsh-qumbul': () => import('../data/maps/warsh_qumbul_map.json', { with: { type: 'json' } }),
  'warsh-rawh': () => import('../data/maps/warsh_rawh_map.json', { with: { type: 'json' } }),
  'warsh-ruways': () => import('../data/maps/warsh_ruways_map.json', { with: { type: 'json' } }),
  'warsh-shouba': () => import('../data/maps/warsh_shouba_map.json', { with: { type: 'json' } }),
  'warsh-wardan': () => import('../data/maps/warsh_wardan_map.json', { with: { type: 'json' } }),
};// MAP_LOADERS_END

const mapCache = new Map();
// MAP_READINGS_LIST_START
const readings = Object.freeze(["albazzi", "aldoori", "alsosi", "dourikisai", "hafs", "harith", "hisham", "ibndhakwan", "ibnjammaz", "idris", "ishaq", "khalafhamzah", "khallad", "qaloon", "qumbul", "rawh", "ruways", "shouba", "wardan", "warsh"]);// MAP_READINGS_LIST_END
const directions = Object.freeze(Object.keys(mapLoaders).sort());

function readingName(value) {
  if (typeof value !== 'string' || !readings.includes(value.toLowerCase())) {
    throw new RangeError(`Unknown reading: ${String(value)}. Available readings: ${readings.join(', ')}`);
  }
  return value.toLowerCase();
}

function positiveInteger(value, label) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) {
    throw new TypeError(`${label} must be a positive integer.`);
  }
  return number;
}

function directionName(from, to) {
  const source = readingName(from);
  const target = readingName(to);
  if (source === target) throw new RangeError('Source and target readings must be different.');
  const direction = `${source}-${target}`;
  if (!mapLoaders[direction]) throw new RangeError(`No map is available for ${direction}.`);
  return direction;
}

/** Return all readings included in this package. */
export function getAvailableReadings() {
  return [...readings];
}

/** Return every available conversion direction, such as "warsh-hafs". */
export function getAvailableDirections() {
  return [...directions];
}

/** Load one packaged map. JSON is lazy-loaded so unused maps are not bundled upfront. */
export async function getAyahMap(from, to) {
  const direction = directionName(from, to);
  if (!mapCache.has(direction)) {
    mapCache.set(direction, mapLoaders[direction]().then((module) => module.default));
  }
  return mapCache.get(direction);
}

/** Get the ayat in the target reading corresponding to an ayah map entry. */
export function getRelatedAyat(ayahMap, surah, ayah) {
  if (!ayahMap || typeof ayahMap !== 'object') throw new TypeError('ayahMap must be a loaded ayah map object.');
  const surahNumber = positiveInteger(surah, 'surah');
  const ayahNumber = positiveInteger(ayah, 'ayah');
  if (surahNumber > 114) throw new RangeError('surah must be between 1 and 114.');
  const related = ayahMap[String(surahNumber)]?.[String(ayahNumber)];
  if (related === undefined) throw new RangeError(`Ayah ${surahNumber}:${ayahNumber} is not present in this map.`);
  return [...related];
}

/** Get all ayah correspondences for one surah. */
export function getSurahMap(ayahMap, surah) {
  if (!ayahMap || typeof ayahMap !== 'object') throw new TypeError('ayahMap must be a loaded ayah map object.');
  const surahNumber = positiveInteger(surah, 'surah');
  if (surahNumber > 114) throw new RangeError('surah must be between 1 and 114.');
  const result = ayahMap[String(surahNumber)];
  if (result === undefined) throw new RangeError(`Surah ${surahNumber} is not present in this map.`);
  return Object.fromEntries(Object.entries(result).map(([ayah, related]) => [ayah, [...related]]));
}

/** Convert one ayah using the map data bundled with this package. */
export async function mapAyah(from, to, surah, ayah) {
  const map = await getAyahMap(from, to);
  const relatedAyat = getRelatedAyat(map, surah, ayah);
  return {
    surah: positiveInteger(surah, 'surah'),
    ayah: positiveInteger(ayah, 'ayah'),
    from: readingName(from),
    to: readingName(to),
    relatedAyat,
  };
}

/** Convert multiple ayat in one surah using the bundled map data. */
export async function mapAyat(from, to, surah, ayatNumbers) {
  if (!Array.isArray(ayatNumbers)) throw new TypeError('ayatNumbers must be an array of positive integers.');
  const map = await getAyahMap(from, to);
  const surahNumber = positiveInteger(surah, 'surah');
  return ayatNumbers.map((ayah) => ({
    ayah: positiveInteger(ayah, 'ayah'),
    relatedAyat: getRelatedAyat(map, surahNumber, ayah),
  }));
}

/** Load a map from a hosted API or static JSON URL, without bundling the maps. */
export async function fetchAyahMap(url, options = {}) {
  if (typeof fetch !== 'function') throw new Error('fetch is not available in this runtime.');
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Unable to fetch ayah map (${response.status} ${response.statusText}).`);
  const data = await response.json();
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new TypeError('The URL did not return an ayah map object.');
  return data;
}

/** Create simple mapping functions around a map already loaded by the app. */
export function createAyahMapper(ayahMap) {
  if (!ayahMap || typeof ayahMap !== 'object') throw new TypeError('ayahMap must be a loaded ayah map object.');
  return Object.freeze({
    mapAyah: (surah, ayah) => getRelatedAyat(ayahMap, surah, ayah),
    getSurahMap: (surah) => getSurahMap(ayahMap, surah),
  });
}

/** Load a bundled map once and return ready-to-use synchronous functions. */
export async function createMapper(from, to) {
  const ayahMap = await getAyahMap(from, to);
  return createAyahMapper(ayahMap);
}
