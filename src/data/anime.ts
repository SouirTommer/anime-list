export type Rating = '夯爆了' | '頂級' | '人上人' | 'NPC'

export interface AnimeItem {
  title: string
  season: string
  rating: Rating
  cover: string
  source: string
}

export const animeList: AnimeItem[] = [
  {
    "title": "迷宮飯",
    "season": "24年1月",
    "rating": "夯爆了",
    "cover": "https://image.tmdb.org/t/p/w300/6kp5sZvgm0tc3fZ2h4FR0wMm2pK.jpg",
    "source": "https://inkafilm.com/zh/tv/207784-1-2"
  },
  {
    "title": "為美好的世界獻上祝福！3",
    "season": "24年4月",
    "rating": "夯爆了",
    "cover": "https://p-cdnstatic.svc.litv.tv/pics/65318-000000-607978.jpg",
    "source": "https://www.litv.tv/comic/watch/VOD00327207"
  },
  {
    "title": "敗北女角太多了！",
    "season": "24年7月",
    "rating": "夯爆了",
    "cover": "https://ry-pic.com/upload/vod/20241002-1/1e612e24081227fbdd83488a905b1cca.jpg",
    "source": "https://wangfei.la/vod-show-class-%E6%97%A5%E9%9F%A9%E5%8A%A8%E6%BC%AB-id-14-letter-B-year-2024.html"
  },
  {
    "title": "Re:從零開始的異世界生活 第三季",
    "season": "24年10月",
    "rating": "夯爆了",
    "cover": "https://img.linetv.tw/large/drama/16678-p_250205.png",
    "source": "https://www.linetv.tw/amp/drama/16678/eps/8"
  },
  {
    "title": "彼方的阿斯特拉",
    "season": "補番",
    "rating": "夯爆了",
    "cover": "https://p2.bahamut.com.tw/B/2KU/37/2eb55b56ed05a8e1655049b61215euh5.JPG",
    "source": "https://gnn.gamer.com.tw/detail.php?sn=182279"
  },
  {
    "title": "我內心的糟糕念頭 第2季",
    "season": "24年1月",
    "rating": "頂級",
    "cover": "https://img.linetv.tw/large/drama/15729-p_240110.png",
    "source": "https://www.linetv.tw/drama/15729/eps/13"
  },
  {
    "title": "無職轉生Ⅱ",
    "season": "24年4月",
    "rating": "夯爆了",
    "cover": "https://tu.moduzytupian.com/upload/vod/20231004-1/04e50b5c5db1da946b95ed7d25f5e2b4.jpg",
    "source": "https://wangfei.la/vod-show-by-hits-class-%E5%8A%A8%E7%94%BB-id-14-letter-W-year-2023.html"
  },
  {
    "title": "擅長逃跑的殿下",
    "season": "24年7月",
    "rating": "頂級",
    "cover": "https://img.ukuapi88.com/upload/vod/20240707-1/eb6552fc7e1cd1b1080c8c2f276bddf2.jpg",
    "source": "https://nnyy.la/vodsearch/-%E7%BB%93%E5%B7%9D%E9%BA%BB%E5%B8%8C------------.html"
  },
  {
    "title": "香格里拉·開拓異境 第二季",
    "season": "24年10月",
    "rating": "頂級",
    "cover": "https://id.e-muse.com/wp-content/uploads/2024/10/%E9%A6%99%E6%A0%BC%E9%87%8C%E6%8B%89%C2%B7%E9%96%8B%E6%8B%93%E7%95%B0%E5%A2%83%EF%BD%9E%E7%B3%9E%E4%BD%9C%E7%8D%B5%E6%89%8B%E6%8C%91%E6%88%B0%E7%A5%9E%E4%BD%9C%EF%BD%9ES2_%E5%8D%B0%E5%AE%98%E7%B6%B2-1.jpg",
    "source": "https://id.e-muse.com/animation/shangri-la-frontier-s2/"
  },
  {
    "title": "JoJo黃金之風",
    "season": "補番",
    "rating": "夯爆了",
    "cover": "https://image.tmdb.org/t/p/w500/https://image.tmdb.org/t/p/w500/291vNz7E7wreJRZFfcJy1zjWQPI.jpg",
    "source": "https://askkpop.com/tv/45790"
  },
  {
    "title": "不死不運",
    "season": "24年1月",
    "rating": "頂級",
    "cover": "https://img.bingfong.com/bingfeng/forum/202310/22/015943hnyipapapcoeia6v.jpg",
    "source": "https://bingfong.com/thread-1935903-1-1.html"
  },
  {
    "title": "鬼滅之刃 柱訓練篇",
    "season": "24年4月",
    "rating": "頂級",
    "cover": "https://encount.press/wp-content/uploads/2025/06/14081411/cd682562209eb72d98cbc3cf57de9e51-650x975.jpg",
    "source": "https://dibalaye.com/?products/detail/G21794226994/"
  },
  {
    "title": "【我推的孩子】第二季",
    "season": "24年7月",
    "rating": "頂級",
    "cover": "https://imgs.gotrip.hk/wp-content/uploads/2023/07/%E8%9E%A2%E5%B9%95%E6%93%B7%E5%8F%96%E7%95%AB%E9%9D%A2-1305_23060432164a3ecce2b0d0.jpeg.webp",
    "source": "https://www.gotrip.hk/%e5%a8%9b%e6%a8%82/%e6%88%91%e6%8e%a8%e7%9a%84%e5%ad%a9%e5%ad%90%e7%ac%ac%e4%ba%8c%e5%ad%a3-%e8%a3%bd%e4%bd%9c-%e5%8a%87%e6%83%85-plt-849504/"
  },
  {
    "title": "DAN DA DAN",
    "season": "24年10月",
    "rating": "頂級",
    "cover": "https://cdn.ome.lt/images/tv/240411/poster/pt.webp",
    "source": "https://www.omelete.com.br/series-tv/ficha/dan-da-dan"
  },
  {
    "title": "戀上換裝娃娃 第1季",
    "season": "補番",
    "rating": "夯爆了",
    "cover": "https://cdn3.am730.com.hk/s3fs-public/styles/article_image/public/2022-03/13-01_0.jpg",
    "source": "https://www.am730.com.hk/columns/309492"
  },
  {
    "title": "香格里拉·開拓異境",
    "season": "24年1月",
    "rating": "頂級",
    "cover": "https://image.tmdb.org/t/p/w300_and_h450_bestv2/6y3uR5qBWnvhOja0xggpCIibFqD.jpg",
    "source": ""
  },
  {
    "title": "怪獸8號",
    "season": "24年4月",
    "rating": "頂級",
    "cover": "https://sfumart.com/wp-content/uploads/2024/04/ky_JP.jpg",
    "source": "https://sfumart.com/museum/580/"
  },
  {
    "title": "杖與劍的魔劍譚",
    "season": "24年7月",
    "rating": "人上人",
    "cover": "https://vbmspic.video.friday.tw/DRAMA/4850/4850_33033.jpg",
    "source": "https://video.friday.tw/act/new_welcomepage/"
  },
  {
    "title": "地。-關於地球的運動-",
    "season": "24年10月",
    "rating": "頂級",
    "cover": "https://image.tmdb.org/t/p/w1280/1VkZ8OeEkN3xUhftVjNisX9CJ2J.jpg",
    "source": "https://flex.movie/zh/series/the-path-2016/similar"
  },
  {
    "title": "小林家的龍女僕 劇場版",
    "season": "補番",
    "rating": "頂級",
    "cover": "https://www.baohu.cc/wp-content/uploads/2026/03/20260309fv7h7.png",
    "source": "https://www.baohu.cc/yule/4223.html"
  },
  {
    "title": "歡迎來到實力至上主義的教室 3rd Season",
    "season": "24年1月",
    "rating": "人上人",
    "cover": "https://p-cdnstatic.svc.litv.tv/pics/26177-000000-590031.jpg",
    "source": "https://www.litv.tv/comic/watch/VOD00316160"
  },
  {
    "title": "我的英雄學院 第七季",
    "season": "24年4月",
    "rating": "頂級",
    "cover": "https://cdn.displate.com/artwork/857x1200/2025-02-27/ce1e840bc89461d4351769b68609f162_585ba0ec12bb50da043e99f1c1304be7.jpg",
    "source": "https://displate.com/displate/8010060?productType=textra"
  },
  {
    "title": "我獨自升級",
    "season": "24年7月",
    "rating": "人上人",
    "cover": "https://assets.nova.com.tw/nova-media/nova/nova-789824e5-ebe8-467e-9240-1dc936fd29b0.png",
    "source": "https://www.nova.com.tw/article/eg/content/65a8bd7fea4de"
  },
  {
    "title": "悲喜漁生",
    "season": "24年10月",
    "rating": "頂級",
    "cover": "https://www.qxxsdwb.vip/upload/vod/20241109-1/efaa97b0ea0cedc83fcbbb1c6406c295.png",
    "source": "http://515you.com/index.php/vod/show/id/4/letter/B/year/2024.html"
  },
  {
    "title": "便．當",
    "season": "補番",
    "rating": "NPC",
    "cover": "https://p2.bahamut.com.tw/B/2KU/95/0000693895.JPG",
    "source": ""
  },
  {
    "title": "肌肉魔法使-MASHLE- 神覺者候補選拔試驗篇",
    "season": "24年1月",
    "rating": "人上人",
    "cover": "https://image.tmdb.org/t/p/original/yORTvQOQTZzZ9JRIpRH4QaIaQBm.jpg",
    "source": "https://fictionhorizon.com/the-best-shonen-anime-of-2025/"
  },
  {
    "title": "關於我轉生變成史萊姆這檔事 第3季",
    "season": "24年4月",
    "rating": "頂級",
    "cover": "https://watch.boopurno.es/img/ff4a6ffb4b128b3eab7d8f2301f75e58/season/3",
    "source": "https://watch.boopurno.es"
  },
  {
    "title": "拉麵赤貓",
    "season": "24年7月",
    "rating": "NPC",
    "cover": "https://img.linetv.tw/medium/drama/16513-p_240815.png",
    "source": "https://app.linetv.tw/channel/2/genre/82?channel_id=2&genre_token=82&sort=VIEW_COUNT_LAST_7_DAYS&source=CHANNEL_FILTER"
  },
  {
    "title": "藥師少女的獨語",
    "season": "24年1月",
    "rating": "人上人",
    "cover": "https://cdn2.ettoday.net/images/8520/8520202.jpg",
    "source": "https://star.ettoday.net/news/3077745"
  },
  {
    "title": "Re:Monster",
    "season": "24年4月",
    "rating": "NPC",
    "cover": "https://img1.fodcyy.com/image/cf2cfa7d4c4efd251ecb2113176531778dc83fb1.jpg",
    "source": "https://www.flixfox.mobi/webtv/ReMonster/9245688810483976"
  },
  {
    "title": "我要【招架】一切",
    "season": "24年7月",
    "rating": "NPC",
    "cover": "https://0a01.bc6968.com/upload/vod/20260421-1/d5b994258376069ee4853be05992cd4b.jpg",
    "source": "https://www.kuaijuwu.cc/voddetail/163790.html"
  },
  {
    "title": "公主殿下，「拷問」的時間到了",
    "season": "24年1月",
    "rating": "NPC",
    "cover": "https://images.gamme.com.tw/kn/2024/03/3/npeWoaSZlaCfmA.jpg",
    "source": "https://kn.gamme.com.tw/20240117262093.html"
  },
  {
    "title": "怪人的沙拉碗",
    "season": "24年4月",
    "rating": "NPC",
    "cover": "https://p-cdnstatic.svc.litv.tv/pics/70283-000000-605976.jpg",
    "source": "https://www.litv.tv/comic/watch/VOD00326483"
  },
  {
    "title": "秒殺外掛太強了",
    "season": "24年1月",
    "rating": "NPC",
    "cover": "https://img.bingfong.com/bingfeng/forum/202401/09/013440dehi8ta1mi5jgami.png",
    "source": "https://bingfong.com/forum.php?mod=viewthread&tid=1945039&extra=page%3D1%26filter%3Ddateline%26orderby%3Dlastpost%26dateline%3D7948800%26typeid%3D1275%26dateline%3D7948800%26typeid%3D1275%26orderby%3Dlastpost"
  },
  {
    "title": "SAKAMOTO DAYS 坂本日常",
    "season": "25年1月",
    "rating": "頂級",
    "cover": "https://assets.recordchina.co.jp/newRc/m400/20250924/a3dcf0beee3d67367cca933029b5faa4.jpg",
    "source": "https://www.recordchina.co.jp/b966002-s25-c30-d0201.html"
  },
  {
    "title": "炎炎消防隊 參之章",
    "season": "25年4月",
    "rating": "人上人",
    "cover": "https://vbmspic.video.friday.tw/GROUP/4055/4055_46712.jpg",
    "source": "https://video.friday.tw/anime"
  },
  {
    "title": "SAKAMOTO DAYS 坂本日常 第2季度",
    "season": "25年7月",
    "rating": "頂級",
    "cover": "https://image.tmdb.org/t/p/w500/zyBsJxH9wd41L4o8wByoXnxR9bB.jpg",
    "source": "https://unimovies.vercel.app/tv/207332"
  },
  {
    "title": "我的英雄學院 Final season",
    "season": "25年10月",
    "rating": "頂級",
    "cover": "https://image.tmdb.org/t/p/w600_and_h900_bestv2/qujEHyDSSbEC6rHxxZf7VjxcBq7.jpg",
    "source": ""
  },
  {
    "title": "BanG Dream! Ave Mujica",
    "season": "25年1月",
    "rating": "人上人",
    "cover": "https://image.tmdb.org/t/p/original/hfAYAe8qWEIvSirVlTfMAa68bpo.jpg",
    "source": "https://tsuzuku.blog/anime/bang-dream-its-mygo-ave-mujica"
  },
  {
    "title": "隨興旅－That's Journey－",
    "season": "25年4月",
    "rating": "NPC",
    "cover": "https://d2ueuvlup6lbue.cloudfront.net/variants/production/store/fitpad/300/420/wztzq73mua1jekic8tipogp2qs8n/_.jpg",
    "source": "https://filmarks.com/animes/2052/2665/reviews/1113826"
  },
  {
    "title": "Silent Witch 沉默魔女的秘密",
    "season": "25年7月",
    "rating": "頂級",
    "cover": "https://blog.ienone.top/anime/anime-review-2025-07/bgm_posters/Silent%20Witch%20%E6%B2%89%E9%BB%98%E9%AD%94%E5%A5%B3%E7%9A%84%E7%A7%98%E5%AF%86_506677.jpg",
    "source": "https://blog.ienone.top/anime/anime-review-2025-07/"
  },
  {
    "title": "SPY×FAMILY 間諜家家酒 第3季",
    "season": "25年10月",
    "rating": "人上人",
    "cover": "https://image.tmdb.org/t/p/original/k1lvoAKlHLrB0vlW3l6AZJMGlk4.jpg",
    "source": "https://awwrated.com/en/search/fet1h9jqmrAM"
  },
  {
    "title": "Dr.STONE SCIENCE FUTURE",
    "season": "25年1月",
    "rating": "人上人",
    "cover": "https://d2ueuvlup6lbue.cloudfront.net/variants/production/store/fitpad/400/560/mqfu0ka8z6co6sgvk8o4my2fk17c/_.jpg",
    "source": "https://store.filmarks.com/products/0ab3a01f54a9587?utm_source=filmarks_web&utm_medium=content_detail&utm_campaign=0ab3a01f54a9587"
  },
  {
    "title": "我的英雄學院-ILLEGALS Vigilante-",
    "season": "25年4月",
    "rating": "NPC",
    "cover": "https://artworks.thetvdb.com/banners/v4/series/458058/posters/67f5b8d6e92e1.jpg",
    "source": "https://thetvdb.plexapp.com/companies/toho-animation"
  },
  {
    "title": "Clevatess -魔獸之王與嬰兒與屍之勇者-",
    "season": "25年7月",
    "rating": "頂級",
    "cover": "https://image.tmdb.org/t/p/w500/1W7Q3DUf46b2lLJF5TUoOlbjJkI.jpg",
    "source": "https://topanimes.net/animes/clevatess-majuu-no-ou-to-akago-to-shikabane-no-yuusha-dublado/"
  },
  {
    "title": "亂馬½ 第二季",
    "season": "25年10月",
    "rating": "人上人",
    "cover": "https://cdn.sounova.com/upload/fa8efsLBYCIpeewiMuiS7.png",
    "source": "https://sounova.com/anime/ranma-anime-season2-netflix-2025"
  },
  {
    "title": "藥師少女的獨語 第2季",
    "season": "25年1月",
    "rating": "人上人",
    "cover": "https://pic1.lycopoi.club/imglycopoi/moepic/2024/10/22/5b79fd6892bac3c6a02c6728e34b7a62.webp",
    "source": "https://www.lycopoi.club/news/page/275?orderby=like"
  },
  {
    "title": "DAN DA DAN 第2季",
    "season": "25年7月",
    "rating": "人上人",
    "cover": "https://neodb.prvcy.page/m/item/fedi/2025/09/27/98344f57-8e7f-4d57-9906-99828a9a023b.png",
    "source": "http://neodb.prvcy.page/users/tonywu/tags/%E9%9D%92%E6%98%A5/"
  },
  {
    "title": "給不滅的你 Season 3",
    "season": "25年10月",
    "rating": "NPC",
    "cover": "https://image.tmdb.org/t/p/w500/812g7EHwZePWPRwQHAeAaNHnTP1.jpg",
    "source": "https://extratorrent.ninjaproxy1.com/torrent/23740641/To+Your+Eternity+S03E15+SUBFRENCH+1080p+CR+WEB+x264+AAC+Tsundere+Raws.html"
  },
  {
    "title": "我獨自升級 第二季",
    "season": "25年1月",
    "rating": "NPC",
    "cover": "https://p-cdnstatic.svc.litv.tv/pics/68157-000000-650271.jpg",
    "source": "https://www.litv.tv/drama/watch/VOD00353328"
  },
  {
    "title": "Dr.STONE 新石紀 SCIENCE FUTURE 第2季度",
    "season": "25年7月",
    "rating": "人上人",
    "cover": "https://image.tmdb.org/t/p/w260_and_h390_bestv2/2C7lHKeWY7k1qEtTKecUHuqKv1X.jpg",
    "source": "https://picmasa.com/explore/wish-dragon-dvd-menu"
  },
  {
    "title": "ONE PUNCH MAN 一拳超人 第3季",
    "season": "25年10月",
    "rating": "NPC",
    "cover": "https://us.oricon-group.com/upimg/detail/6000/6895/img660/OnePunchManSeason3%20(5).jpg",
    "source": "https://us.oricon-group.com/news/6895/"
  },
  {
    "title": "怪獸8號 第2季",
    "season": "25年7月",
    "rating": "人上人",
    "cover": "https://p-cdnstatic.svc.litv.tv/pics/70376-000000-678932.jpg",
    "source": "https://staging-ppnfree.svc.litv.tv/subject/credit/74663?content-type=comic"
  },
  {
    "title": "異世界四重奏3",
    "season": "25年10月",
    "rating": "NPC",
    "cover": "https://m.media-amazon.com/images/M/MV5BMDJjNGYwNjUtN2YxMi00NmI3LWJlOGItZTFjM2NkMGEyMzJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "source": "https://www.imdb.com/title/tt9193770/fullcredits/"
  },
  {
    "title": "明日方舟 焰燼曙明",
    "season": "25年7月",
    "rating": "NPC",
    "cover": "https://img.ukuapi88.com/upload/vod/20250705-1/5fd27713d53847689cbfa70f365ca9e7.webp",
    "source": "https://www.yupage.com/search.php?searchword=%E6%97%A5%E7%AC%A0%E9%98%B3%E5%AD%90"
  },
  {
    "title": "葬送的芙莉蓮 第2季",
    "season": "26年1月",
    "rating": "夯爆了",
    "cover": "https://img2.animattoys.com/img-e04ab5b5faf9d08b4f376a5f71bddcaf1763709923.jpg",
    "source": "https://www.animattoys.com/detail/RazUwY93/日式相聲番落語朱音第二季公開預告27年1月播出"
  },
  {
    "title": "Re:從零開始的異世界生活 第4季",
    "season": "26年4月",
    "rating": "夯爆了",
    "cover": "https://id.e-muse.com/wp-content/uploads/2026/03/Re%E5%BE%9E%E9%9B%B6%E9%96%8B%E5%A7%8B%E7%9A%84%E7%95%B0%E4%B8%96%E7%95%8C%E7%94%9F%E6%B4%BBSeason-4_%E5%AE%98%E7%B6%B2%E8%8B%B1-2.jpg",
    "source": "https://id.e-muse.com/news_years_cat/2026/"
  },
  {
    "title": "畫完這個再去死",
    "season": "26年7月",
    "rating": "夯爆了",
    "cover": "https://image.tmdb.org/t/p/original/wyNF7ZhfyOihNwLponoegKK7xQQ.jpg",
    "source": "https://awwrated.com/zh-tw/netflix/81787975"
  },
  {
    "title": "學生會也有洞！",
    "season": "26年10月",
    "rating": "夯爆了",
    "cover": "https://image.tmdb.org/t/p/w500/beOFjsIivKbRZvdLL9PrFMOM5WG.jpg",
    "source": "https://www.dakedake.com/"
  },
  {
    "title": "咒術廻戰 死滅迴游篇 前篇",
    "season": "26年1月",
    "rating": "夯爆了",
    "cover": "https://vbmspic.video.friday.tw/GROUP/4622/4622_97215_L.png",
    "source": "https://video.friday.tw/anime/detail/4622"
  },
  {
    "title": "黃泉雙使",
    "season": "26年4月",
    "rating": "夯爆了",
    "cover": "https://1010-style.com/assets/viu/update_20260612/anime_1c.png",
    "source": "https://www.1010.com.hk/tc/viu"
  },
  {
    "title": "與奔馳於透明之夜的你，談一場看不見的戀愛",
    "season": "26年7月",
    "rating": "夯爆了",
    "cover": "https://image.tmdb.org/t/p/w780/2niOCxDblN9fTL33zGmphQ0zmMW.jpg",
    "source": "https://peakflix.net/zh/title/tv-309974/"
  },
  {
    "title": "黑色五叶草2",
    "season": "26年10月",
    "rating": "夯爆了",
    "cover": "https://img.linetv.tw/large/drama/23563-p_260930.jpg",
    "source": "https://www.linetv.tw/drama/23563"
  },
  {
    "title": "黃金神威 最終章",
    "season": "26年1月",
    "rating": "夯爆了",
    "cover": "https://image.tmdb.org/t/p/w300/hmi93t8yl4dk3ermeyjZwTdHlZT.jpg",
    "source": "https://flickfocus.com/shows/golden-kamuy/posters"
  },
  {
    "title": "上伊那牡丹，醉姿如百合",
    "season": "26年4月",
    "rating": "夯爆了",
    "cover": "https://p2.bahamut.com.tw/B/2KU/08/5d19996d7fe7c1cb11a1cac44b1y9po5.JPG",
    "source": "https://ani.gamer.com.tw/animeVideo.php?sn=48592"
  },
  {
    "title": "無職轉生～到了異世界就拿出真本事～ 第三季",
    "season": "26年7月",
    "rating": "夯爆了",
    "cover": "https://img.370kan5.com/file/img/4/86/85658.jpg",
    "source": "https://www.370kan5.net/movie/48052"
  },
  {
    "title": "FX戰士久留美",
    "season": "26年10月",
    "rating": "頂級",
    "cover": "https://www.moezone.app/wp-content/uploads/moezone-bangumi/622288-6fe7d8cb.webp",
    "source": "https://www.moezone.app"
  },
  {
    "title": "判處勇者刑 懲罰勇者9004隊刑務紀錄",
    "season": "26年1月",
    "rating": "頂級",
    "cover": "https://img.4gamers.com.tw/puku-clone-version/05c7f67d2f4d5ea88821b80a9f04d18b65d53116.jpeg",
    "source": "https://www.4gamers.com.tw/news/detail/69614/sentenced-to-be-a-hero-the-prison-records-of-penal-hero-unit-9004-animation"
  },
  {
    "title": "婚姻劇毒",
    "season": "26年4月",
    "rating": "夯爆了",
    "cover": "https://image.xb1.com/ico/vSMNi73O92Ga4jZKb9cDkhwhxuW.jpg",
    "source": "https://www.xb1.com/search/%E8%8C%89%E8%8E%89%E7%99%BD%E7%9F%B3?p=2"
  },
  {
    "title": "穹廬下的魔女",
    "season": "26年7月",
    "rating": "夯爆了",
    "cover": "https://neodb.social/m/item/tmdb_tv/2026/06/26/0c372fb8-c3a8-4e86-857e-76b7cb155b3f.jpg",
    "source": "https://neodb.social/tv/7P2RbcOyWrOqhbvRMxgPYi"
  },
  {
    "title": "JOJO 飆馬野郎",
    "season": "26年10月",
    "rating": "頂級",
    "cover": "https://cdn-origin.cool-style.com.tw/cool/2026/03/image123.png",
    "source": "https://www.cool-style.com.tw/wd2/archives/1279674-%e3%80%8a%e9%a3%86%e9%a6%ac%e9%87%8e%e9%83%8e-jojo%e7%9a%84%e5%a5%87%e5%a6%99%e5%86%92%e9%9a%aa%e3%80%8b%e7%8f%be%e5%b7%b2%e4%b8%8a%e6%9e%b6-netflix%ef%bc%81%e9%a6%96%e9%9b%86%e7%8d%b2%e8%b6%85"
  },
  {
    "title": "【我推的孩子】第三季",
    "season": "26年1月",
    "rating": "頂級",
    "cover": "https://pic.upmedia.mg/upfile/img/2026/0102/202601021425131317.webp",
    "source": "https://www.upmedia.mg/tw/game/animation/248712"
  },
  {
    "title": "日本三國",
    "season": "26年4月",
    "rating": "頂級",
    "cover": "https://image.zeta-ai.io/plot-cover-image/bddcfc69-3eb1-46a0-b04d-2717d31413d0/c24561e3-1777-4d27-8ca0-1145d0cd06ae.jpeg",
    "source": "https://aichatwiki.net/characters/최서윤-a711cd87"
  },
  {
    "title": "幼女戰記2",
    "season": "26年7月",
    "rating": "夯爆了",
    "cover": "https://times-abema.ismcdn.jp/mwimgs/3/c/724w/img_3c3b03f45a8ad2c3d89f25c78d170941961659.jpg",
    "source": "https://times.abema.tv/articles/-/10212027?page=1"
  },
  {
    "title": "你好，身為魔女的我，被心上人委託製作迷情藥",
    "season": "26年10月",
    "rating": "人上人",
    "cover": "https://multianime.com.mx/wp-content/uploads/2026/09/22Hello-I-Am-a-Witch-and-My-Crush-Wants-Me-to-Make-a-Love-Potion22-revela-trailer-canciones-y-estreno-para-el-5-de-octubre.-Centimillimental-.jpg",
    "source": "https://multianime.com.mx/2026/10/15/hello-i-am-a-witch-estrena-sus-openings-y-endings-sin-creditos-anime-romance-crunchyroll/"
  },
  {
    "title": "地獄樂 第二季",
    "season": "26年1月",
    "rating": "頂級",
    "cover": "https://image.tmdb.org/t/p/original/3U5n6taYRiDElcZ4PIkmRmuaC9I.jpg",
    "source": "https://awwrated.com/zh-tw/netflix/81574246"
  },
  {
    "title": "MAO摩緒",
    "season": "26年4月",
    "rating": "人上人",
    "cover": "https://media.themoviedb.org/t/p/w600_and_h900_face/kdti4Dm7XPV0Os2Jjzd188AWTQ3.jpg",
    "source": "https://www.themoviedb.org/tv/295999-mao"
  },
  {
    "title": "Re:從零開始的異世界生活 第4季",
    "season": "26年7月",
    "rating": "夯爆了",
    "cover": "https://id.e-muse.com/wp-content/uploads/2026/03/Re%E5%BE%9E%E9%9B%B6%E9%96%8B%E5%A7%8B%E7%9A%84%E7%95%B0%E4%B8%96%E7%95%8C%E7%94%9F%E6%B4%BBSeason-4_%E5%AE%98%E7%B6%B2%E8%8B%B1-2.jpg",
    "source": "https://id.e-muse.com/news_years_cat/2026/"
  },
  {
    "title": "炎炎消防隊 參之章 第二季度",
    "season": "26年1月",
    "rating": "人上人",
    "cover": "https://image.tmdb.org/t/p/w300/nCPxskiSfcr2UYBv0TgSAUW4YPJ.jpg",
    "source": "https://blog.anidive.org/2026/01/nen-no-shouboutai-san-no-shou-part-2-3729901.html"
  },
  {
    "title": "歡迎來到實力至上主義的教室 二年級生",
    "season": "26年4月",
    "rating": "人上人",
    "cover": "https://vbmspic.video.friday.tw/DRAMA/4838/4838_3321_S.jpg",
    "source": "https://video.friday.tw/anime"
  },
  {
    "title": "我是不才惡女",
    "season": "26年7月",
    "rating": "夯爆了",
    "cover": "https://image.tmdb.org/t/p/original/dsRVinqN7kIyIOaiU3Tcv5rwijO.jpg",
    "source": "https://www.comicbasics.com/here-are-the-best-series-to-binge-on-hulu-in-july-2026/"
  },
  {
    "title": "我的英雄學院-ILLEGALS Vigilante- 第2季",
    "season": "26年1月",
    "rating": "NPC",
    "cover": "https://miraianime.net/wp-content/uploads//Vigilante-Boku-no-Hero-Academia-1-728x1024.jpg",
    "source": "https://miraianime.net/subtitle/vigilante-boku-no-hero-academia-illegals-2nd-season/"
  },
  {
    "title": "關於我轉生變成史萊姆這檔事 第4季 第一部份",
    "season": "26年4月",
    "rating": "人上人",
    "cover": "https://vbmspic.video.friday.tw/GROUP/4835/4835_36899_L.jpg",
    "source": "https://video.friday.tw/anime"
  },
  {
    "title": "Clevatess －魔獸之王與嬰兒與屍之勇者－ 第二季",
    "season": "26年7月",
    "rating": "頂級",
    "cover": "https://www.tvguide.or.jp/db/wp-content/uploads/public/anime/clevatess/season2/series_thumbnail_59955.jpg",
    "source": "https://www.tvguide.or.jp/db/cast/cast-8604/"
  },
  {
    "title": "給不滅的你 Season 3",
    "season": "26年1月",
    "rating": "NPC",
    "cover": "https://image.tmdb.org/t/p/w500/812g7EHwZePWPRwQHAeAaNHnTP1.jpg",
    "source": "https://extratorrent.ninjaproxy1.com/torrent/23740641/To+Your+Eternity+S03E15+SUBFRENCH+1080p+CR+WEB+x264+AAC+Tsundere+Raws.html"
  },
  {
    "title": "Dr.STONE 新石紀 SCIENCE FUTURE 第3季度",
    "season": "26年4月",
    "rating": "人上人",
    "cover": "https://anime119.com/wp-content/uploads/2026/04/Dr.-Science-Future-Part-3-%E0%B8%94%E0%B9%87%E0%B8%AD%E0%B8%81%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%AA%E0%B9%82%E0%B8%95%E0%B8%99-%E0%B8%A0%E0%B8%B2%E0%B8%84-4-%E0%B8%9E%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B8%95-3.webp",
    "source": "https://anime119.com/462890"
  },
  {
    "title": "攻殼機動隊THE GHOST IN THE SHELL",
    "season": "26年7月",
    "rating": "頂級",
    "cover": "https://livedoor.blogimg.jp/love120331/imgs/2/7/27824ff9-s.jpg",
    "source": ""
  },
  {
    "title": "靠死亡遊戲混飯吃。",
    "season": "26年1月",
    "rating": "NPC",
    "cover": "https://image.tmdb.org/t/p/w300_and_h450_bestv2/5UvY16ggLIkcjWOm2cTT7WikWT4.jpg",
    "source": ""
  },
  {
    "title": "異世界悠閒農家2",
    "season": "26年4月",
    "rating": "NPC",
    "cover": "https://www.e-muse.com/wp-content/uploads/2026/03/%E7%95%B0%E4%B8%96%E7%95%8C%E6%82%A0%E9%96%92%E8%BE%B2%E5%AE%B6S2_%E5%AE%98%E7%B6%B2%E7%B9%81.jpg",
    "source": "https://www.e-muse.com/zh/latest-news/%e6%8b%89%e6%8b%89%e7%86%8a-latest-news-202604/"
  },
  {
    "title": "尼古喵喵",
    "season": "26年7月",
    "rating": "頂級",
    "cover": "https://images.justwatch.com/poster/346915800/s332/ni-gu-miao-miao.jpg",
    "source": "https://www.justwatch.com/tw/節目/bang-dream-yume-mita/季-1"
  },
  {
    "title": "杖與劍的魔劍譚 第2季",
    "season": "26年4月",
    "rating": "NPC",
    "cover": "https://vbmspic.video.friday.tw/DRAMA/4850/4850_33033.jpg",
    "source": "https://video.friday.tw/act/new_welcomepage/"
  },
  {
    "title": "再見菈菈",
    "season": "26年7月",
    "rating": "人上人",
    "cover": "https://oss.ypggb.com/i/2026/08/24/du37lk-0.jpg",
    "source": "https://ypggb.com/?thread-554653.htm"
  },
  {
    "title": "春夏秋冬代行者 春之舞",
    "season": "26年4月",
    "rating": "NPC",
    "cover": "https://img.ghij.tw/usr/uploads/ghij/31206345-38896d042d15c775.png",
    "source": "https://www.jqkl.net/JQKL-video/8592.html"
  },
  {
    "title": "關於我轉生變成史萊姆這檔事 第4季 第一部份",
    "season": "26年7月",
    "rating": "人上人",
    "cover": "https://vbmspic.video.friday.tw/GROUP/4835/4835_36899_L.jpg",
    "source": "https://video.friday.tw/anime"
  },
  {
    "title": "花織同學轉生後還是想幹架",
    "season": "26年7月",
    "rating": "NPC",
    "cover": "https://rfx.hpoi.net/gk/cover/n/2026/06/2017a402262d43eba2b21bcb27108644.jpg",
    "source": "https://www.hpoi.net/company/2289"
  },
  {
    "title": "躲在超市後門抽菸的兩人",
    "season": "26年7月",
    "rating": "NPC",
    "cover": "https://image.tmdb.org/t/p/w300/eHz8ZXMeqUOtZXhJTQcuWMMGqEb.jpg",
    "source": "https://cinerie.com/pt/series/smoking-behind-the-supermarket-with-you/imagens/"
  },
  {
    "title": "擅長逃跑的殿下 第二季",
    "season": "26年7月",
    "rating": "NPC",
    "cover": "https://img.toy-people.com/member/176629733886.jpg",
    "source": "https://www.toy-people.com/?p=106159"
  },
  {
    "title": "刃牙道無敵武士",
    "season": "26年7月",
    "rating": "NPC",
    "cover": "https://img.baidu.com.btba.xiaoeryi.com/upload/2026/06/12/7b897331911P87.big.jpg",
    "source": "https://m.bitba.vip/star/%E5%9C%9F%E9%97%A8%E4%BB%81.html"
  },
  {
    "title": "電馭叛客：邊緣行者2 (拉完了)",
    "season": "26年10月",
    "rating": "NPC",
    "cover": "https://www.japaholic.com/storage/files/article_images/ODcyMDIyMTAzMTIzNDkwNTE5.jpg",
    "source": "https://www.japaholic.com/tw/article/latest?page=375"
  }
]
