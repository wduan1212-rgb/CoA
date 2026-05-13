# 晶核 · 龙尉 AI Creative Campaign Lab

这是一个用于游戏创意策划面试展示的静态网页项目，围绕《晶核》新职业「龙尉」构建 campaign case：

- 首页角色视频与视觉氛围展示
- 角色理解、受众拆分、创意路径与素材落地链路
- PV / 国内信息流广告 / 海外信息流广告三条成片展示
- AI Prompt Lab：按角色卡、国内剧情版 / 海外方向批量生成信息流广告提示词

## 在线访问

GitHub Pages：

https://wduan1212-rgb.github.io/CoA/

## 本地预览

这是纯静态网页，直接打开 `index.html` 即可预览。也可以用本地静态服务：

```bash
python3 -m http.server 8123
```

然后访问：

```text
http://127.0.0.1:8123/
```

## 文件结构

```text
index.html
src/
  main.js
  styles.css
  data/promptPacks.js
public/
  assets/
  posters/
  videos/
新补充/
三个成片/
图片素材，不要讲绿底ui加入网页/
```

## 说明

仓库仅保留网页运行所需资源，未包含项目里的过程视频素材文件夹。PV 概念片已压缩为 GitHub 可上传的展示版本，避免超过单文件限制。

## 协议

请查看 [LICENSE](LICENSE)。本项目用于个人作品集与面试展示，素材版权归原权利方及创作者所有，未经授权请勿商用或二次分发。
