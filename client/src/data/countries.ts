export interface Country {
  name: string;
  nameEn: string;
  flag: string;
  capital: string;
  region: 'east-asia' | 'southeast-asia' | 'south-asia' | 'central-asia' | 'west-asia';
  population: string;
  area: string;
}

export interface Region {
  id: 'east-asia' | 'southeast-asia' | 'south-asia' | 'central-asia' | 'west-asia';
  name: string;
  nameEn: string;
  color: string;
  description: string;
}

export const regions: Region[] = [
  {
    id: 'east-asia',
    name: '东亚',
    nameEn: 'East Asia',
    color: '#E879A8',
    description: '东亚地区包括中国、日本、韩国、朝鲜和蒙古，是世界上人口最稠密的地区之一。'
  },
  {
    id: 'southeast-asia',
    name: '东南亚',
    nameEn: 'Southeast Asia',
    color: '#10B981',
    description: '东南亚地区以其多样的文化、热带气候和繁荣的经济而闻名。'
  },
  {
    id: 'south-asia',
    name: '南亚',
    nameEn: 'South Asia',
    color: '#F59E0B',
    description: '南亚是世界上人口第二多的地区，拥有丰富的文化遗产和多样的地理特征。'
  },
  {
    id: 'central-asia',
    name: '中亚',
    nameEn: 'Central Asia',
    color: '#D97706',
    description: '中亚地区因其丝绸之路的历史地位和独特的地理位置而具有重要意义。'
  },
  {
    id: 'west-asia',
    name: '西亚',
    nameEn: 'West Asia',
    color: '#FB923C',
    description: '西亚地区是人类文明的摇篮，拥有悠久的历史和丰富的文化遗产。'
  }
];

export const countries: Country[] = [
  // 东亚
  { name: '中国', nameEn: 'China', flag: '🇨🇳', capital: '北京', region: 'east-asia', population: '14.1亿', area: '960万km²' },
  { name: '日本', nameEn: 'Japan', flag: '🇯🇵', capital: '东京', region: 'east-asia', population: '1.25亿', area: '37.8万km²' },
  { name: '韩国', nameEn: 'South Korea', flag: '🇰🇷', capital: '首尔', region: 'east-asia', population: '5200万', area: '10.0万km²' },
  { name: '朝鲜', nameEn: 'North Korea', flag: '🇰🇵', capital: '平壤', region: 'east-asia', population: '2600万', area: '12.0万km²' },
  { name: '蒙古', nameEn: 'Mongolia', flag: '🇲🇳', capital: '乌兰巴托', region: 'east-asia', population: '330万', area: '156万km²' },

  // 东南亚
  { name: '越南', nameEn: 'Vietnam', flag: '🇻🇳', capital: '河内', region: 'southeast-asia', population: '9800万', area: '33.1万km²' },
  { name: '老挝', nameEn: 'Laos', flag: '🇱🇦', capital: '万象', region: 'southeast-asia', population: '750万', area: '23.7万km²' },
  { name: '柬埔寨', nameEn: 'Cambodia', flag: '🇰🇭', capital: '金边', region: 'southeast-asia', population: '1700万', area: '18.1万km²' },
  { name: '泰国', nameEn: 'Thailand', flag: '🇹🇭', capital: '曼谷', region: 'southeast-asia', population: '7100万', area: '51.3万km²' },
  { name: '缅甸', nameEn: 'Myanmar', flag: '🇲🇲', capital: '内比都', region: 'southeast-asia', population: '5400万', area: '67.7万km²' },
  { name: '马来西亚', nameEn: 'Malaysia', flag: '🇲🇾', capital: '吉隆坡', region: 'southeast-asia', population: '3400万', area: '33.0万km²' },
  { name: '新加坡', nameEn: 'Singapore', flag: '🇸🇬', capital: '新加坡', region: 'southeast-asia', population: '570万', area: '0.73万km²' },
  { name: '印度尼西亚', nameEn: 'Indonesia', flag: '🇮🇩', capital: '雅加达', region: 'southeast-asia', population: '2.75亿', area: '191万km²' },
  { name: '文莱', nameEn: 'Brunei', flag: '🇧🇳', capital: '斯里巴加湾市', region: 'southeast-asia', population: '44万', area: '0.58万km²' },
  { name: '菲律宾', nameEn: 'Philippines', flag: '🇵🇭', capital: '马尼拉', region: 'southeast-asia', population: '1.2亿', area: '29.9万km²' },
  { name: '东帝汶', nameEn: 'Timor-Leste', flag: '🇹🇱', capital: '帝力', region: 'southeast-asia', population: '130万', area: '1.5万km²' },

  // 南亚
  { name: '印度', nameEn: 'India', flag: '🇮🇳', capital: '新德里', region: 'south-asia', population: '14.2亿', area: '328万km²' },
  { name: '巴基斯坦', nameEn: 'Pakistan', flag: '🇵🇰', capital: '伊斯兰堡', region: 'south-asia', population: '2.4亿', area: '88.1万km²' },
  { name: '孟加拉国', nameEn: 'Bangladesh', flag: '🇧🇩', capital: '达卡', region: 'south-asia', population: '1.7亿', area: '14.8万km²' },
  { name: '斯里兰卡', nameEn: 'Sri Lanka', flag: '🇱🇰', capital: '科伦坡', region: 'south-asia', population: '2200万', area: '6.56万km²' },
  { name: '尼泊尔', nameEn: 'Nepal', flag: '🇳🇵', capital: '加德满都', region: 'south-asia', population: '3000万', area: '14.7万km²' },
  { name: '不丹', nameEn: 'Bhutan', flag: '🇧🇹', capital: '廷布', region: 'south-asia', population: '77万', area: '3.8万km²' },
  { name: '马尔代夫', nameEn: 'Maldives', flag: '🇲🇻', capital: '马累', region: 'south-asia', population: '54万', area: '0.30万km²' },
  { name: '阿富汗', nameEn: 'Afghanistan', flag: '🇦🇫', capital: '喀布尔', region: 'south-asia', population: '4000万', area: '65.2万km²' },

  // 中亚
  { name: '哈萨克斯坦', nameEn: 'Kazakhstan', flag: '🇰🇿', capital: '阿斯塔纳', region: 'central-asia', population: '1950万', area: '272万km²' },
  { name: '吉尔吉斯斯坦', nameEn: 'Kyrgyzstan', flag: '🇰🇬', capital: '比什凯克', region: 'central-asia', population: '680万', area: '19.9万km²' },
  { name: '塔吉克斯坦', nameEn: 'Tajikistan', flag: '🇹🇯', capital: '杜尚别', region: 'central-asia', population: '1000万', area: '14.3万km²' },
  { name: '乌兹别克斯坦', nameEn: 'Uzbekistan', flag: '🇺🇿', capital: '塔什干', region: 'central-asia', population: '3400万', area: '44.7万km²' },
  { name: '土库曼斯坦', nameEn: 'Turkmenistan', flag: '🇹🇲', capital: '阿什哈巴德', region: 'central-asia', population: '630万', area: '48.8万km²' },

  // 西亚
  { name: '沙特阿拉伯', nameEn: 'Saudi Arabia', flag: '🇸🇦', capital: '利雅得', region: 'west-asia', population: '3600万', area: '215万km²' },
  { name: '阿联酋', nameEn: 'United Arab Emirates', flag: '🇦🇪', capital: '阿布扎比', region: 'west-asia', population: '1000万', area: '8.36万km²' },
  { name: '阿曼', nameEn: 'Oman', flag: '🇴🇲', capital: '马斯喀特', region: 'west-asia', population: '530万', area: '30.9万km²' },
  { name: '也门', nameEn: 'Yemen', flag: '🇾🇪', capital: '萨那', region: 'west-asia', population: '3400万', area: '52.8万km²' },
  { name: '卡塔尔', nameEn: 'Qatar', flag: '🇶🇦', capital: '多哈', region: 'west-asia', population: '300万', area: '1.15万km²' },
  { name: '科威特', nameEn: 'Kuwait', flag: '🇰🇼', capital: '科威特城', region: 'west-asia', population: '430万', area: '1.78万km²' },
  { name: '巴林', nameEn: 'Bahrain', flag: '🇧🇭', capital: '麦纳麦', region: 'west-asia', population: '180万', area: '0.77万km²' },
  { name: '伊拉克', nameEn: 'Iraq', flag: '🇮🇶', capital: '巴格达', region: 'west-asia', population: '4300万', area: '43.8万km²' },
  { name: '叙利亚', nameEn: 'Syria', flag: '🇸🇾', capital: '大马士革', region: 'west-asia', population: '2200万', area: '18.5万km²' },
  { name: '约旦', nameEn: 'Jordan', flag: '🇯🇴', capital: '安曼', region: 'west-asia', population: '1000万', area: '8.96万km²' },
  { name: '黎巴嫩', nameEn: 'Lebanon', flag: '🇱🇧', capital: '贝鲁特', region: 'west-asia', population: '680万', area: '1.04万km²' },
  { name: '以色列', nameEn: 'Israel', flag: '🇮🇱', capital: '耶路撒冷', region: 'west-asia', population: '950万', area: '2.07万km²' },
  { name: '巴勒斯坦', nameEn: 'Palestine', flag: '🇵🇸', capital: '拉姆安拉', region: 'west-asia', population: '530万', area: '0.61万km²' },
  { name: '土耳其', nameEn: 'Turkey', flag: '🇹🇷', capital: '安卡拉', region: 'west-asia', population: '8600万', area: '78.4万km²' },
  { name: '伊朗', nameEn: 'Iran', flag: '🇮🇷', capital: '德黑兰', region: 'west-asia', population: '8900万', area: '164万km²' },
  { name: '塞浦路斯', nameEn: 'Cyprus', flag: '🇨🇾', capital: '尼科西亚', region: 'west-asia', population: '120万', area: '0.93万km²' },
  { name: '亚美尼亚', nameEn: 'Armenia', flag: '🇦🇲', capital: '埃里温', region: 'west-asia', population: '290万', area: '2.97万km²' },
  { name: '阿塞拜疆', nameEn: 'Azerbaijan', flag: '🇦🇿', capital: '巴库', region: 'west-asia', population: '1000万', area: '8.66万km²' },
  { name: '格鲁吉亚', nameEn: 'Georgia', flag: '🇬🇪', capital: '第比利斯', region: 'west-asia', population: '370万', area: '6.97万km²' }
];
