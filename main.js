// main.js
// 说明：这里放一些很基础的小交互逻辑，尽量保持简单，方便你阅读和修改

// 1. 为同一页面内的锚点链接添加平滑滚动效果（例如首页 Scroll 按钮）
//    如果链接是跳到其他页面的，这里不会影响。
(function enableSmoothScrollForAnchors() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth" });
    });
  });
})();

// 2. 微信二维码弹层，用于社交平台中的微信卡片
(function setupWeChatQrOverlay() {
  const trigger = document.querySelector('[data-qr-trigger="wechat"]');
  const overlay = document.getElementById("wechat-qr-overlay");
  if (!trigger || !overlay) return;

  const closeBtn = overlay.querySelector(".qr-overlay__close");
  const backdrop = overlay.querySelector(".qr-overlay__backdrop");

  const open = () => overlay.setAttribute("aria-hidden", "false");
  const close = () => overlay.setAttribute("aria-hidden", "true");

  trigger.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  if (backdrop) backdrop.addEventListener("click", close);
})();

// 3. 首页 About Me 右侧随机音乐播放器
//    提示：你可以把音乐文件放在 /music 目录下，然后修改下面的播放列表
(function setupRandomMusicPlayer() {
  const audio = document.getElementById("music-audio");
  const button = document.querySelector(".music-player__button");
  const trackLabel = document.getElementById("music-current-track");
  if (!audio || !button || !trackLabel) return;

  // 音乐播放列表：从音乐文件夹中随机播放
  const playlist = [
    { src: "音乐/Q Train - Adam MacDougall.mp3", name: "Q Train - Adam MacDougall" },
    { src: "音乐/Missed My Chance - The Grey Room _ Clark Sims.mp3", name: "Missed My Chance - The Grey Room _ Clark Sims" },
    { src: "音乐/A Dyin' Breed - The Grey Room _ Density & Time.mp3", name: "A Dyin' Breed - The Grey Room _ Density & Time" },
    { src: "音乐/Claim To Fame - The Grey Room _ Clark Sims.mp3", name: "Claim To Fame - The Grey Room _ Clark Sims" },
  ];

  let isPlaying = false;
  let currentTrack = null;

  // 监听音频播放状态变化
  audio.addEventListener('play', () => {
    isPlaying = true;
    button.textContent = '暂停';
  });

  audio.addEventListener('pause', () => {
    isPlaying = false;
    button.textContent = '播放随机歌曲';
  });

  audio.addEventListener('ended', () => {
    isPlaying = false;
    button.textContent = '播放随机歌曲';
  });

  button.addEventListener("click", () => {
    if (!playlist.length) {
      alert("还没有在 main.js 里配置你的歌曲文件，可以按注释提示添加。");
      return;
    }

    // 如果正在播放，则暂停
    if (isPlaying) {
      audio.pause();
      return;
    }

    // 如果暂停状态，继续播放
    if (currentTrack && audio.src) {
      audio.play().catch(() => {});
      return;
    }

    // 否则随机选择新歌曲播放
    const randomIndex = Math.floor(Math.random() * playlist.length);
    currentTrack = playlist[randomIndex];
    audio.src = currentTrack.src;
    trackLabel.textContent = "当前：" + currentTrack.name;

    audio
      .play()
      .catch(() => {
        // 如果浏览器阻止自动播放，这里静默失败即可
      });
  });
})();

// 4. LIFE 模块分类切换功能
(function setupLifeCategories() {
  const categories = document.querySelectorAll('#life-categories .tag[data-category]');
  const photosContainer = document.getElementById('life-photos');
  const subtitle = document.getElementById('life-subtitle');
  if (!categories.length || !photosContainer || !subtitle) return;

  const subtitles = {
    'ALIVE': '一些生活的碎片',
    'WATCH': '反正我觉着挺好看的',
    '🐱': '这是我的猫，它没有走丢，只是太可爱了想让你也看看'
  };

  const defaultSubtitle = '一些照片，没有什么特殊含义';
  let currentCategory = null; // 初始状态：未选中任何分类

  // 获取所有照片元素
  const allPhotos = Array.from(photosContainer.querySelectorAll('[data-life-category]'));
  
  // 填充照片到至少4张（如果不足则重复）
  function fillPhotos(photos) {
    const filledPhotos = [...photos];
    while (filledPhotos.length < 4) {
      filledPhotos.push(...photos);
    }
    return filledPhotos.slice(0, Math.max(4, photos.length));
  }

  // 显示指定分类的照片
  function showCategoryPhotos(category) {
    const categoryPhotos = allPhotos.filter(photo => 
      photo.getAttribute('data-life-category') === category
    );
    
    // 如果照片不足4张，自动填充
    const filledPhotos = fillPhotos(categoryPhotos);
    
    // 清空容器
    photosContainer.innerHTML = '';
    
    // 添加照片到容器
    filledPhotos.forEach(photo => {
      const clonedPhoto = photo.cloneNode(true);
      clonedPhoto.style.display = 'block';
      photosContainer.appendChild(clonedPhoto);
    });
  }

  // 打乱数组顺序（Fisher-Yates洗牌算法）
  function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // 显示所有照片（初始状态，打乱顺序）
  function showAllPhotos() {
    photosContainer.innerHTML = '';
    // 打乱照片顺序
    const shuffledPhotos = shuffleArray(allPhotos);
    shuffledPhotos.forEach(photo => {
      const clonedPhoto = photo.cloneNode(true);
      clonedPhoto.style.display = 'block';
      photosContainer.appendChild(clonedPhoto);
    });
  }

  categories.forEach(category => {
    category.addEventListener('click', () => {
      const selectedCategory = category.getAttribute('data-category');
      
      // 如果点击的是当前已激活的分类，则回到初始状态
      if (currentCategory === selectedCategory && category.classList.contains('tag--active')) {
        // 取消所有按钮的激活状态
        categories.forEach(cat => cat.classList.remove('tag--active'));
        currentCategory = null;
        
        // 恢复初始状态：显示所有照片
        showAllPhotos();
        subtitle.textContent = defaultSubtitle;
      } else {
        // 更新分类按钮状态
        categories.forEach(cat => cat.classList.remove('tag--active'));
        category.classList.add('tag--active');
        currentCategory = selectedCategory;
        
        // 更新副标题
        subtitle.textContent = subtitles[selectedCategory] || defaultSubtitle;
        
        // 显示对应分类的照片
        showCategoryPhotos(selectedCategory);
      }
    });
  });

  // 初始化：显示所有照片，不选中任何分类
  showAllPhotos();
})();

// 5. LIFE 模块图片查看器
(function setupLifeImageViewer() {
  const photosContainer = document.getElementById('life-photos');
  const viewer = document.getElementById('image-viewer');
  const viewerImg = document.getElementById('image-viewer-img');
  const closeBtn = viewer?.querySelector('.image-viewer__close');
  const backdrop = viewer?.querySelector('.image-viewer__backdrop');
  
  if (!photosContainer || !viewer || !viewerImg) return;

  const open = (imageSrc) => {
    viewerImg.src = imageSrc;
    viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // 防止背景滚动
  };

  const close = () => {
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // 恢复滚动
  };

  // 点击照片卡片打开查看器
  photosContainer.addEventListener('click', (e) => {
    const photoItem = e.target.closest('.life-photo-item');
    if (!photoItem) return;
    
    const imageSrc = photoItem.getAttribute('data-photo-src') || 
                     photoItem.querySelector('img')?.src;
    if (imageSrc) {
      open(imageSrc);
    }
  });

  // 关闭按钮
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);
  
  // ESC 键关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && viewer.getAttribute('aria-hidden') === 'false') {
      close();
    }
  });
})();

// 6. 项目展开/收起功能
(function setupProjectExpand() {
  // 点击封面图片展开
  const projectCovers = document.querySelectorAll('.project-cover');
  const collapseButtons = document.querySelectorAll('.project-collapse-btn');

  projectCovers.forEach(cover => {
    cover.addEventListener('click', () => {
      const projectType = cover.getAttribute('data-project');
      
      // 如果是小游戏项目，直接打开新窗口
      if (projectType === 'game') {
        window.open('贪吃蛇/index.html', '_blank', 'noopener,noreferrer');
        return;
      }
      
      // 如果是AI+答案之书项目，打开链接
      if (projectType === 'answerbook') {
        window.open('https://daanzhishu-nine.vercel.app/', '_blank', 'noopener,noreferrer');
        return;
      }
      
      const preview = document.getElementById(`project-${projectType}-preview`);
      const full = document.getElementById(`project-${projectType}-full`);
      const previewContainer = preview?.closest('.project-preview');

      if (preview && full && previewContainer) {
        previewContainer.style.display = 'none';
        full.classList.remove('project-full--hidden');
        // 滚动到展开的内容
        full.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  collapseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectType = btn.getAttribute('data-project');
      const preview = document.getElementById(`project-${projectType}-preview`);
      const full = document.getElementById(`project-${projectType}-full`);
      const previewContainer = preview?.closest('.project-preview');

      if (preview && full && previewContainer) {
        full.classList.add('project-full--hidden');
        previewContainer.style.display = 'block';
        // 滚动到预览区域
        previewContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();

// 7. 项目提示弹窗功能
function showProjectTip(message) {
  const overlay = document.getElementById('project-tip-overlay');
  const text = document.getElementById('project-tip-text');
  const closeBtn = overlay?.querySelector('.project-tip-overlay__close');
  const backdrop = overlay?.querySelector('.project-tip-overlay__backdrop');
  
  if (!overlay || !text) return;
  
  // 设置提示文本
  text.textContent = message;
  
  // 显示弹窗
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // 防止背景滚动
  
  // 关闭函数
  const close = () => {
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // 恢复滚动
  };
  
  // 绑定关闭事件
  if (closeBtn) closeBtn.addEventListener('click', close, { once: true });
  if (backdrop) backdrop.addEventListener('click', close, { once: true });
  
  // ESC 键关闭
  const handleEsc = (e) => {
    if (e.key === 'Escape' && overlay.getAttribute('aria-hidden') === 'false') {
      close();
      document.removeEventListener('keydown', handleEsc);
    }
  };
  document.addEventListener('keydown', handleEsc);
}

// 8. 随记分类切换功能
(function setupNoteCategories() {
  // 处理首页的随记预览
  const previewCategories = document.querySelectorAll('#notes-categories .tag[data-category]');
  const previewList = document.getElementById('notes-preview-list');
  
  if (previewCategories.length && previewList) {
    let currentPreviewCategory = null;
    
    previewCategories.forEach(category => {
      category.addEventListener('click', () => {
        const selectedCategory = category.getAttribute('data-category');
        
        // 如果点击的是当前已激活的分类，则回到初始状态
        if (currentPreviewCategory === selectedCategory && category.classList.contains('tag--active')) {
          previewCategories.forEach(cat => cat.classList.remove('tag--active'));
          currentPreviewCategory = null;
          
          // 显示所有随记
          const allNotes = previewList.querySelectorAll('.note-preview');
          allNotes.forEach(note => {
            note.style.display = '';
          });
          
          // 移除空状态提示
          const emptyMsg = previewList.querySelector('.notes-empty-message');
          if (emptyMsg) emptyMsg.remove();
        } else {
          // 更新分类按钮状态
          previewCategories.forEach(cat => cat.classList.remove('tag--active'));
          category.classList.add('tag--active');
          currentPreviewCategory = selectedCategory;
          
          // 筛选随记
          const allNotes = previewList.querySelectorAll('.note-preview');
          let hasNotes = false;
          
          allNotes.forEach(note => {
            const noteCategory = note.getAttribute('data-note-category');
            if (noteCategory === selectedCategory) {
              note.style.display = '';
              hasNotes = true;
            } else {
              note.style.display = 'none';
            }
          });
          
          // 移除之前的空状态提示
          const existingEmptyMsg = previewList.querySelector('.notes-empty-message');
          if (existingEmptyMsg) existingEmptyMsg.remove();
          
          // 如果没有随记，显示提示
          if (!hasNotes) {
            const emptyMsg = document.createElement('p');
            emptyMsg.className = 'notes-empty-message';
            emptyMsg.textContent = '这个分类下还没有东西';
            previewList.appendChild(emptyMsg);
          }
        }
      });
    });
  }
  
  // 处理随记页面的完整列表
  const notesCategories = document.querySelectorAll('#notes-categories .tag[data-category]');
  const notesList = document.getElementById('notes-list');
  
  if (notesCategories.length && notesList && notesList !== previewList) {
    let currentNotesCategory = null;
    
    notesCategories.forEach(category => {
      category.addEventListener('click', () => {
        const selectedCategory = category.getAttribute('data-category');
        
        // 如果点击的是当前已激活的分类，则回到初始状态
        if (currentNotesCategory === selectedCategory && category.classList.contains('tag--active')) {
          notesCategories.forEach(cat => cat.classList.remove('tag--active'));
          currentNotesCategory = null;
          
          // 显示所有随记
          const allNotes = notesList.querySelectorAll('.note-item');
          allNotes.forEach(note => {
            note.style.display = '';
          });
          
          // 移除空状态提示
          const emptyMsg = notesList.querySelector('.notes-empty-message');
          if (emptyMsg) emptyMsg.remove();
        } else {
          // 更新分类按钮状态
          notesCategories.forEach(cat => cat.classList.remove('tag--active'));
          category.classList.add('tag--active');
          currentNotesCategory = selectedCategory;
          
          // 筛选随记
          const allNotes = notesList.querySelectorAll('.note-item');
          let hasNotes = false;
          
          allNotes.forEach(note => {
            // 跳过占位符
            if (note.classList.contains('note-item--placeholder')) {
              note.style.display = 'none';
              return;
            }
            
            const noteCategory = note.getAttribute('data-note-category');
            if (noteCategory === selectedCategory) {
              note.style.display = '';
              hasNotes = true;
            } else {
              note.style.display = 'none';
            }
          });
          
          // 移除之前的空状态提示
          const existingEmptyMsg = notesList.querySelector('.notes-empty-message');
          if (existingEmptyMsg) existingEmptyMsg.remove();
          
          // 如果没有随记，显示提示
          if (!hasNotes) {
            const emptyMsg = document.createElement('p');
            emptyMsg.className = 'notes-empty-message';
            emptyMsg.textContent = '这个分类下还没有东西';
            notesList.appendChild(emptyMsg);
          }
        }
      });
    });
  }
})();

