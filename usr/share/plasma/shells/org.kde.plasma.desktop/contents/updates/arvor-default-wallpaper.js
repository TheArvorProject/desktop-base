// Runs once per user. Only sets the wallpaper where none was chosen.
var allDesktops = desktops();
for (var i = 0; i < allDesktops.length; i++) {
    var desktop = allDesktops[i];
    if (desktop.wallpaperPlugin != "org.kde.image") {
        continue;
    }
    desktop.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    if (!desktop.readConfig("Image")) {
        desktop.writeConfig("Image", "file:///usr/share/wallpapers/lakemeadows/");
    }
}
